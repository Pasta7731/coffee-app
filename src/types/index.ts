// Stored values use English keys. Thai text is only for display (see src/data).

export type MenuCategory = "coffee" | "non_coffee" | "bakery";

export type MenuItem = {
  id: string;
  name: string;
  thaiName: string;
  description: string;
  /** Base price in baht, before options. */
  price: number;
  category: MenuCategory;
  emoji: string;
  color: string;
  isNew?: boolean;
  isPopular?: boolean;
  customizable: boolean;
};

export type SizeKey = "regular" | "large";
export type SweetnessKey = "normal" | "less" | "none";
export type ToppingKey = "none" | "espresso_shot" | "oat_milk";

export type OptionChoice<K extends string> = {
  value: K;
  label: string;
  /** Price change in baht when this choice is picked. */
  priceDelta: number;
};

export type DrinkOptions = {
  size: SizeKey;
  sweetness: SweetnessKey;
  topping: ToppingKey;
};

export type CartItem = {
  /** Unique per item + option combination. */
  id: string;
  item: MenuItem;
  quantity: number;
  /** Only set for customizable items. */
  options?: DrinkOptions;
  /** Base price plus all option prices, for one unit. */
  unitPrice: number;
};

export type DiningOption = "dine_in" | "takeaway";

export type DayKey = "sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat";

export type DayHours = {
  /** "HH:mm", 24-hour clock. */
  open: string;
  /** "HH:mm", 24-hour clock. Must be later than `open` on the same day. */
  close: string;
  closed: boolean;
};

export type WeeklyHours = Record<DayKey, DayHours>;

export type Role = "customer" | "owner";

export type AppUser = {
  uid: string;
  displayName: string;
};
