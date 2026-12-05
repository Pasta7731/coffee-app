import {
  findChoice,
  sizeOptions,
  sweetnessOptions,
  toppingOptions,
} from "@/data/options";
import type { CartItem, DrinkOptions, MenuItem } from "@/types";

/** Price change from the chosen options. */
export function optionsPrice(options: DrinkOptions): number {
  return (
    findChoice(sizeOptions, options.size).priceDelta +
    findChoice(sweetnessOptions, options.sweetness).priceDelta +
    findChoice(toppingOptions, options.topping).priceDelta
  );
}

/** Price of one unit: base price plus all option prices. */
export function unitPrice(item: MenuItem, options?: DrinkOptions): number {
  if (!item.customizable || !options) return item.price;
  return item.price + optionsPrice(options);
}

export function lineTotal(entry: CartItem): number {
  return entry.unitPrice * entry.quantity;
}

export function cartTotal(cart: CartItem[]): number {
  return cart.reduce((sum, entry) => sum + lineTotal(entry), 0);
}
