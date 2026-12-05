import type {
  DiningOption,
  DrinkOptions,
  OptionChoice,
  SizeKey,
  SweetnessKey,
  ToppingKey,
} from "@/types";

export const sizeOptions: OptionChoice<SizeKey>[] = [
  { value: "regular", label: "ปกติ", priceDelta: 0 },
  { value: "large", label: "ใหญ่", priceDelta: 15 },
];

export const sweetnessOptions: OptionChoice<SweetnessKey>[] = [
  { value: "normal", label: "หวานปกติ", priceDelta: 0 },
  { value: "less", label: "หวานน้อย", priceDelta: 0 },
  { value: "none", label: "ไม่หวาน", priceDelta: 0 },
];

export const toppingOptions: OptionChoice<ToppingKey>[] = [
  { value: "none", label: "ไม่เพิ่ม", priceDelta: 0 },
  { value: "espresso_shot", label: "ช็อตเอสเพรสโซ", priceDelta: 15 },
  { value: "oat_milk", label: "โอ๊ตมิลก์", priceDelta: 20 },
];

export const defaultDrinkOptions: DrinkOptions = {
  size: "regular",
  sweetness: "less",
  topping: "none",
};

export const diningOptionLabels: Record<DiningOption, string> = {
  dine_in: "ทานที่ร้าน",
  takeaway: "สั่งกลับบ้าน",
};

export function findChoice<K extends string>(
  choices: OptionChoice<K>[],
  value: K,
): OptionChoice<K> {
  const choice = choices.find((entry) => entry.value === value);
  if (!choice) throw new Error(`Unknown option value: ${value}`);
  return choice;
}

/** Thai summary of the chosen options, e.g. "ใหญ่ · หวานน้อย · โอ๊ตมิลก์". */
export function describeOptions(options: DrinkOptions): string {
  return [
    findChoice(sizeOptions, options.size).label,
    findChoice(sweetnessOptions, options.sweetness).label,
    findChoice(toppingOptions, options.topping).label,
  ].join(" · ");
}
