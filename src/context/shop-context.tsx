import { weeklyHours } from "@/data/shop";
import { isOpenNow } from "@/lib/hours";
import type { WeeklyHours } from "@/types";
import {
  createContext,
  PropsWithChildren,
  use,
  useEffect,
  useMemo,
  useState,
} from "react";

type ShopContextValue = {
  hours: WeeklyHours;
  /** Current time, refreshed every 30 seconds. */
  now: Date;
  /** Inside opening hours right now. */
  withinHours: boolean;
  /** Owner has paused orders. */
  ordersPaused: boolean;
  /** Customers can order: within hours and not paused. */
  isOpen: boolean;
  toggleOrdersPaused: () => void;
  isAvailable: (itemId: string) => boolean;
  toggleAvailability: (itemId: string) => void;
};

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: PropsWithChildren) {
  const [now, setNow] = useState(() => new Date());
  const [ordersPaused, setOrdersPaused] = useState(false);
  const [unavailable, setUnavailable] = useState<ReadonlySet<string>>(
    () => new Set(),
  );

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const value = useMemo<ShopContextValue>(() => {
    const withinHours = isOpenNow(weeklyHours, now);
    return {
      hours: weeklyHours,
      now,
      withinHours,
      ordersPaused,
      isOpen: withinHours && !ordersPaused,
      toggleOrdersPaused: () => setOrdersPaused((paused) => !paused),
      isAvailable: (itemId) => !unavailable.has(itemId),
      toggleAvailability: (itemId) =>
        setUnavailable((current) => {
          const next = new Set(current);
          if (next.has(itemId)) next.delete(itemId);
          else next.add(itemId);
          return next;
        }),
    };
  }, [now, ordersPaused, unavailable]);

  return <ShopContext value={value}>{children}</ShopContext>;
}

export function useShop() {
  const value = use(ShopContext);
  if (!value) throw new Error("useShop must be used within ShopProvider");
  return value;
}
