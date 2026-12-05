import { seedMenuItems } from "@/data/menu";
import { seedShop } from "@/data/shop";
import { isOpenNow } from "@/lib/hours";
import { db } from "@/services/firebase";
import type { OpenMode, ShopDoc, WeeklyHours } from "@/types";
import { doc, onSnapshot, updateDoc, writeBatch } from "firebase/firestore";
import {
  createContext,
  PropsWithChildren,
  use,
  useEffect,
  useMemo,
  useState,
} from "react";

const shopRef = doc(db, "shop", "main");

type ShopContextValue = {
  name: string;
  hours: WeeklyHours;
  /** Current time, refreshed every 30 seconds. */
  now: Date;
  /** Inside opening hours right now. */
  withinHours: boolean;
  /** Owner's choice: follow the hours, or force open / closed. */
  openMode: OpenMode;
  /** Shop accepts orders: forced open, or auto and within hours. */
  isOpen: boolean;
  /** True until shop/main has been read once. */
  loading: boolean;
  /** shop/main exists in Firestore (false before the owner seeds it). */
  exists: boolean;
  /** Owner only: saves the mode to Firestore. */
  setOpenMode: (mode: OpenMode) => Promise<void>;
  /** Owner only: writes the starting shop and menu to Firestore. */
  seedDatabase: () => Promise<void>;
};

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: PropsWithChildren) {
  const [now, setNow] = useState(() => new Date());
  const [shop, setShop] = useState<ShopDoc | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(
    () =>
      onSnapshot(
        shopRef,
        (snapshot) => {
          setShop(snapshot.exists() ? (snapshot.data() as ShopDoc) : null);
          setLoading(false);
        },
        (error) => {
          console.warn("Shop listener failed", error);
          setLoading(false);
        },
      ),
    [],
  );

  const value = useMemo<ShopContextValue>(() => {
    // Until the shop document exists, show the starting values.
    const current = shop ?? seedShop;
    const withinHours = isOpenNow(current.hours, now);
    return {
      name: current.name,
      hours: current.hours,
      now,
      withinHours,
      openMode: current.mode,
      isOpen:
        current.mode === "open" || (current.mode === "auto" && withinHours),
      loading,
      exists: shop !== null,
      setOpenMode: (mode) => updateDoc(shopRef, { mode }),
      seedDatabase: async () => {
        const batch = writeBatch(db);
        batch.set(shopRef, seedShop);
        for (const { id, ...item } of seedMenuItems) {
          batch.set(doc(db, "menuItems", id), item);
        }
        await batch.commit();
      },
    };
  }, [shop, now, loading]);

  return <ShopContext value={value}>{children}</ShopContext>;
}

export function useShop() {
  const value = use(ShopContext);
  if (!value) throw new Error("useShop must be used within ShopProvider");
  return value;
}
