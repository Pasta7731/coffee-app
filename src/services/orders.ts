import { describeOptions } from "@/data/options";
import { auth, db } from "@/services/firebase";
import type {
  CartItem,
  DiningOption,
  Order,
  OrderCounterDoc,
  OrderDoc,
  OrderStatus,
  PaymentMethod,
} from "@/types";
import {
  collection,
  doc,
  DocumentSnapshot,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { useEffect, useState } from "react";

const ordersRef = collection(db, "orders");
const counterRef = doc(db, "counters", "orders");

/** Local date as "YYYY-MM-DD"; order numbers restart each day. */
export function todayKey(date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** 7 -> "#007" */
export const formatOrderNo = (orderNo: number) =>
  `#${String(orderNo).padStart(3, "0")}`;

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "รอรับออเดอร์",
  preparing: "กำลังทำ",
  ready: "พร้อมรับ",
  completed: "รับแล้ว",
  cancelled: "ยกเลิก",
};

/** The steps a normal order goes through, in order. */
export const orderSteps: OrderStatus[] = [
  "pending",
  "preparing",
  "ready",
  "completed",
];

export const paymentLabels: Record<PaymentMethod, string> = {
  counter: "จ่ายที่ร้าน",
  promptpay: "พร้อมเพย์ (QR)",
};

export const isActiveOrder = (order: Order) =>
  order.status !== "completed" && order.status !== "cancelled";

type PlaceOrderInput = {
  cart: CartItem[];
  customerName: string;
  phone: string;
  dining: DiningOption;
  note: string;
  paymentMethod: PaymentMethod;
};

/**
 * Saves the order and takes the next number from counters/orders in one
 * transaction, so two customers never get the same number.
 * Returns the new order's id.
 */
export async function placeOrder(input: PlaceOrderInput): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("Not signed in");
  const orderRef = doc(ordersRef);
  const day = todayKey();
  const lines = input.cart.map((entry) => ({
    itemId: entry.item.id,
    thaiName: entry.item.thaiName,
    quantity: entry.quantity,
    unitPrice: entry.unitPrice,
    optionsText: describeOptions(entry.item, entry.selections),
  }));
  const total = lines.reduce(
    (sum, line) => sum + line.unitPrice * line.quantity,
    0,
  );

  await runTransaction(db, async (transaction) => {
    const counter = await transaction.get(counterRef);
    const previous = counter.data() as OrderCounterDoc | undefined;
    const orderNo = previous?.day === day ? previous.last + 1 : 1;
    transaction.set(counterRef, { day, last: orderNo });
    const order: OrderDoc = {
      orderNo,
      day,
      customerId: uid,
      customerName: input.customerName,
      phone: input.phone,
      dining: input.dining,
      note: input.note,
      lines,
      total,
      status: "pending",
      paymentMethod: input.paymentMethod,
      paid: false,
    };
    transaction.set(orderRef, { ...order, createdAt: serverTimestamp() });
  });
  return orderRef.id;
}

/** Owner: move the order to another status. */
export const setOrderStatus = (id: string, status: OrderStatus) =>
  updateDoc(doc(db, "orders", id), { status, updatedAt: serverTimestamp() });

/**
 * Marks the order as paid. The owner uses it for cash at the counter;
 * the customer uses it after the (mock) PromptPay QR.
 */
export const markOrderPaid = (id: string) =>
  updateDoc(doc(db, "orders", id), { paid: true, paidAt: serverTimestamp() });

const toOrder = (snapshot: DocumentSnapshot): Order => {
  // "estimate" gives a time right away, before the server confirms it.
  const data = snapshot.data({ serverTimestamps: "estimate" }) ?? {};
  return {
    ...(data as OrderDoc),
    id: snapshot.id,
    createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
  };
};

const newestFirst = (a: Order, b: Order) => b.createdAt - a.createdAt;

type Live<T> = { data: T; loading: boolean; error: boolean };

/** One order, live. */
export function useOrder(id: string | undefined): Live<Order | null> {
  const [state, setState] = useState<Live<Order | null>>({
    data: null,
    loading: true,
    error: false,
  });
  useEffect(() => {
    if (!id) return;
    return onSnapshot(
      doc(db, "orders", id),
      (snapshot) =>
        setState({
          data: snapshot.exists() ? toOrder(snapshot) : null,
          loading: false,
          error: false,
        }),
      (error) => {
        console.warn("Order listener failed", error);
        setState({ data: null, loading: false, error: true });
      },
    );
  }, [id]);
  return state;
}

/**
 * Live list of orders matching one filter, newest first.
 * Sorted here instead of in Firestore so no composite index is needed.
 */
function useOrderList(
  field: "customerId" | "day",
  value: string | null,
): Live<Order[]> {
  const [state, setState] = useState<Live<Order[]>>({
    data: [],
    loading: true,
    error: false,
  });
  useEffect(() => {
    if (!value) return;
    return onSnapshot(
      query(ordersRef, where(field, "==", value)),
      (snapshot) =>
        setState({
          data: snapshot.docs.map(toOrder).sort(newestFirst),
          loading: false,
          error: false,
        }),
      (error) => {
        console.warn("Orders listener failed", error);
        setState({ data: [], loading: false, error: true });
      },
    );
  }, [field, value]);
  return state;
}

/** The signed-in customer's own orders. */
export const useMyOrders = (uid: string | null) =>
  useOrderList("customerId", uid);

/** Owner: every order placed on `day` (defaults to today). */
export const useDayOrders = (day: string) => useOrderList("day", day);
