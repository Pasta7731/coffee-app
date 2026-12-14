// Stored values use English keys. Thai text is only for display.
// These shapes match the Firestore documents (see firestore.rules).

/** A bundled image (the number from require) or a download URL string. */
export type MenuImage = number | string;

export type MenuCategory = "coffee" | "non_coffee" | "bakery";

export type OptionChoice = {
  value: string;
  label: string;
  /** Price change in baht when this choice is picked. */
  priceDelta: number;
};

/** One customisable group on an item, e.g. size or sweetness. */
export type OptionGroup = {
  key: string;
  label: string;
  choices: OptionChoice[];
  /** Value of the choice picked by default. */
  defaultValue: string;
};

/** Picked choice per option group key, e.g. { size: "large" }. */
export type OptionSelections = Record<string, string>;

/** Firestore: menuItems/{id} */
export type MenuItemDoc = {
  name: string;
  thaiName: string;
  description: string;
  /** Base price in baht, before options. */
  price: number;
  category: MenuCategory;
  isNew?: boolean;
  isPopular?: boolean;
  /** Empty for items with no choices (e.g. bakery). */
  optionGroups: OptionGroup[];
  /** False when the owner hides the item. */
  available: boolean;
  sortOrder: number;
  /** Download URL, once photos are uploaded. */
  imageUrl?: string;
};

export type MenuItem = Omit<MenuItemDoc, "imageUrl"> & {
  id: string;
  /** Photo of the item; missing until the shop adds one. */
  image?: MenuImage;
};

export type CartItem = {
  /** Unique per item + option combination. */
  id: string;
  item: MenuItem;
  quantity: number;
  /** Empty for items without options. */
  selections: OptionSelections;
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

/** auto = follow weekly hours; open / closed = owner override. */
export type OpenMode = "auto" | "open" | "closed";

/** Firestore: shop/main */
export type ShopDoc = {
  name: string;
  hours: WeeklyHours;
  mode: OpenMode;
};

export type Role = "customer" | "owner";

/** Firestore: users/{uid}. Role can only be changed in the Firebase console. */
export type UserProfile = {
  displayName: string;
  phone: string;
  role: Role;
};

export type AppUser = {
  uid: string;
  /** Signed in anonymously (no account yet). */
  isGuest: boolean;
  email: string | null;
};

export type OrderStatus =
  | "pending"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled";

/** counter = pay at the counter; promptpay = in-app QR (mock, no real money). */
export type PaymentMethod = "counter" | "promptpay";

/** One line of an order, copied from the cart so later menu edits don't change it. */
export type OrderLine = {
  itemId: string;
  thaiName: string;
  quantity: number;
  unitPrice: number;
  /** Thai summary of the chosen options. */
  optionsText: string;
};

/** Firestore: counters/orders. Order numbers restart at 1 every day. */
export type OrderCounterDoc = {
  /** Local date "YYYY-MM-DD" of the last order. */
  day: string;
  /** Number given to the last order that day. */
  last: number;
};

/** Firestore: orders/{id} */
export type OrderDoc = {
  /** Daily number shown to the customer and the counter, e.g. 7 -> "#007". */
  orderNo: number;
  /** Local date "YYYY-MM-DD" the order was placed. */
  day: string;
  customerId: string;
  customerName: string;
  phone: string;
  dining: DiningOption;
  note: string;
  lines: OrderLine[];
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paid: boolean;
  /** The customer attached a payment slip (stored in slips/{orderId}). */
  hasSlip?: boolean;
};

export type Order = OrderDoc & {
  id: string;
  /** Milliseconds since epoch (estimated until the server confirms). */
  createdAt: number;
};
