import { chosenOptions } from "@/data/options";
import type { CartItem, MenuItem, OptionSelections } from "@/types";

/** Price of one unit: base price plus the price of every chosen option. */
export function unitPrice(item: MenuItem, selections: OptionSelections): number {
  return chosenOptions(item, selections).reduce(
    (sum, choice) => sum + (choice?.priceDelta ?? 0),
    item.price,
  );
}

export function lineTotal(entry: CartItem): number {
  return entry.unitPrice * entry.quantity;
}

export function cartTotal(cart: CartItem[]): number {
  return cart.reduce((sum, entry) => sum + lineTotal(entry), 0);
}
