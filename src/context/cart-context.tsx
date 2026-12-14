import { useMenu } from "@/context/menu-context";
import { cartTotal, unitPrice } from "@/lib/price";
import type { CartItem, MenuItem, OptionSelections } from "@/types";
import {
  createContext,
  PropsWithChildren,
  use,
  useMemo,
  useState,
} from "react";

type CartContextValue = {
  cart: CartItem[];
  addItem: (item: MenuItem, selections: OptionSelections) => void;
  updateQuantity: (id: string, change: number) => void;
  clearCart: () => void;
  /** Sum of unitPrice * quantity (base price + size/topping prices). */
  total: number;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);

/** Same item with the same choices -> same cart line. */
const cartItemId = (item: MenuItem, selections: OptionSelections) =>
  [
    item.id,
    ...item.optionGroups.map((group) => selections[group.key] ?? ""),
  ].join(":");

type StoredLine = Omit<CartItem, "unitPrice">;

export function CartProvider({ children }: PropsWithChildren) {
  const [lines, setCart] = useState<StoredLine[]>([]);
  const { findItem } = useMenu();

  // Prices are worked out from the live menu every time, so the base price
  // and every option price (size, topping) are always in the total.
  const cart = useMemo<CartItem[]>(
    () =>
      lines.map((entry) => {
        const item = findItem(entry.item.id) ?? entry.item;
        return { ...entry, item, unitPrice: unitPrice(item, entry.selections) };
      }),
    [lines, findItem],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      addItem: (item, selections) => {
        const id = cartItemId(item, selections);
        setCart((current) =>
          current.some((entry) => entry.id === id)
            ? current.map((entry) =>
                entry.id === id
                  ? { ...entry, quantity: entry.quantity + 1 }
                  : entry,
              )
            : [
                ...current,
                {
                  id,
                  item,
                  quantity: 1,
                  selections,
                },
              ],
        );
      },
      updateQuantity: (id, change) =>
        setCart((current) =>
          current.flatMap((entry) =>
            entry.id !== id
              ? [entry]
              : entry.quantity + change > 0
                ? [{ ...entry, quantity: entry.quantity + change }]
                : [],
          ),
        ),
      clearCart: () => setCart([]),
      total: cartTotal(cart),
      count: cart.reduce((sum, entry) => sum + entry.quantity, 0),
    }),
    [cart],
  );

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const value = use(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}
