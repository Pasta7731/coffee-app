import { useShopStatusText } from "@/components/ShopStatusCard";
import { OrderLines, PaymentPill, StatusPill } from "@/components/OrderParts";
import { Button, Chip } from "@/components/ui";
import { useShop } from "@/context/shop-context";
import { diningOptionLabels } from "@/data/options";
import { firebaseErrorMessage } from "@/lib/auth-errors";
import {
  formatOrderNo,
  isActiveOrder,
  markOrderPaid,
  setOrderStatus,
  todayKey,
  useDayOrders,
} from "@/services/orders";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { Order, OrderStatus } from "@/types";
import { loadSlip } from "@/services/slips";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

/** The one main button for each status: what the shop does next. */
const nextStep: Partial<Record<OrderStatus, { to: OrderStatus; label: string }>> = {
  pending: { to: "preparing", label: "รับออเดอร์ · เริ่มทำ" },
  preparing: { to: "ready", label: "ทำเสร็จแล้ว · เรียกลูกค้า" },
  ready: { to: "completed", label: "ลูกค้ารับแล้ว" },
};

const timeOf = (millis: number) =>
  new Date(millis).toLocaleTimeString("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
  });

export default function OwnerOrderBoard() {
  const { isOpen } = useShop();
  const status = useShopStatusText();
  const [day, setDay] = useState(todayKey);
  const { data: orders, error } = useDayOrders(day);
  const [showDone, setShowDone] = useState(false);

  // Keep following "today" if the screen stays open past midnight.
  const today = todayKey();
  if (today !== day) setDay(today);

  const active = orders
    .filter(isActiveOrder)
    // Oldest first, so the shop works through the queue in order.
    .sort((a, b) => a.createdAt - b.createdAt);
  const done = orders.filter((order) => !isActiveOrder(order));
  const shown = showDone ? done : active;

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
      >
        <View
          style={[
            styles.statusBar,
            { backgroundColor: isOpen ? colors.primarySoft : colors.closed },
          ]}
        >
          <Text style={styles.statusText}>{status.title}</Text>
          <Text
            accessibilityRole="button"
            style={styles.link}
            onPress={() => router.push("/owner/settings")}
          >
            ตั้งค่าร้าน
          </Text>
        </View>

        <View style={[shared.wrapRow, styles.tabs]}>
          <Chip
            label={`ต้องทำ (${active.length})`}
            selected={!showDone}
            onPress={() => setShowDone(false)}
          />
          <Chip
            label={`เสร็จแล้ว (${done.length})`}
            selected={showDone}
            onPress={() => setShowDone(true)}
          />
        </View>

        {error && (
          <Text style={styles.error}>
            โหลดออเดอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ตหรือสิทธิ์เจ้าของร้าน
          </Text>
        )}
        {!shown.length && (
          <Text style={styles.empty}>
            {showDone ? "ยังไม่มีออเดอร์ที่เสร็จวันนี้" : "ยังไม่มีออเดอร์ใหม่"}
          </Text>
        )}
        {shown.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </ScrollView>
    </View>
  );
}

function OrderCard({ order }: { order: Order }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [slip, setSlip] = useState<string | null>(null);
  const next = nextStep[order.status];
  const active = isActiveOrder(order);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (writeError) {
      setError(firebaseErrorMessage(writeError));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View
      style={[
        shared.card,
        styles.card,
        order.status === "pending" && styles.cardNew,
      ]}
    >
      <View style={styles.cardTop}>
        <Text style={styles.orderNo}>{formatOrderNo(order.orderNo)}</Text>
        <Text style={shared.muted}>{timeOf(order.createdAt)}</Text>
      </View>
      <Text style={styles.customer}>
        {order.customerName} · {order.phone}
      </Text>
      <View style={shared.wrapRow}>
        <StatusPill status={order.status} />
        <PaymentPill order={order} />
        <View style={styles.diningPill}>
          <Text style={styles.diningText}>{diningOptionLabels[order.dining]}</Text>
        </View>
      </View>

      {order.hasSlip && (
        <Text
          accessibilityRole="button"
          style={styles.slipLink}
          onPress={() =>
            slip
              ? setSlip(null)
              : run(async () => {
                  const image = await loadSlip(order.id);
                  if (image) setSlip(image);
                  else setError("ไม่พบสลิป");
                })
          }
        >
          {slip ? "ซ่อนสลิป" : "ดูสลิปที่ลูกค้าแนบ"}
        </Text>
      )}
      {slip && <Image source={slip} contentFit="contain" style={styles.slip} />}

      <View style={styles.lines}>
        <OrderLines order={order} />
      </View>

      {error && <Text style={styles.error}>{error}</Text>}

      {active && (
        <View style={styles.actions}>
          {next && (
            <Button
              label={next.label}
              disabled={busy}
              onPress={() => run(() => setOrderStatus(order.id, next.to))}
            />
          )}
          {!order.paid && (
            <Button
              variant="secondary"
              label="รับเงินแล้ว"
              disabled={busy}
              onPress={() => run(() => markOrderPaid(order.id))}
            />
          )}
          {(order.status === "pending" || order.status === "preparing") && (
            <Text
              accessibilityRole="button"
              style={styles.cancel}
              onPress={() => {
                if (!confirmCancel) return setConfirmCancel(true);
                run(() => setOrderStatus(order.id, "cancelled"));
              }}
            >
              {confirmCancel ? "แตะอีกครั้งเพื่อยืนยันยกเลิก" : "ยกเลิกออเดอร์"}
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  statusBar: {
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusText: { color: colors.ink, fontWeight: "800", flex: 1 },
  link: { color: colors.primaryDark, fontWeight: "800" },
  tabs: { marginTop: 16, marginBottom: 14 },
  empty: { color: colors.muted, textAlign: "center", marginTop: 30 },
  error: { color: colors.error, fontWeight: "700", marginBottom: 10 },
  card: { padding: 16, gap: 8, marginBottom: 12 },
  cardNew: { borderColor: colors.primary, borderWidth: 2 },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderNo: { color: colors.primary, fontSize: 26, fontWeight: "900" },
  customer: { color: colors.ink, fontWeight: "700" },
  diningPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 99,
    backgroundColor: colors.milkTeaSoft,
  },
  diningText: { color: colors.ink, fontWeight: "800", fontSize: 12 },
  lines: { marginTop: 6 },
  slipLink: { color: colors.primaryDark, fontWeight: "800" },
  slip: {
    width: "100%",
    aspectRatio: 3 / 4,
    borderRadius: 12,
    backgroundColor: colors.milkTeaSoft,
  },
  actions: { gap: 8, marginTop: 8 },
  cancel: {
    color: colors.error,
    textAlign: "center",
    fontWeight: "700",
    paddingVertical: 6,
  },
});
