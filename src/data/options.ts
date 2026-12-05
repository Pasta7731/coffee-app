import type {
  DiningOption,
  MenuItem,
  OptionGroup,
  OptionSelections,
} from "@/types";

/** Standard drink options. Used when seeding the menu into Firestore. */
export const drinkOptionGroups: OptionGroup[] = [
  {
    key: "size",
    label: "ขนาดแก้ว",
    defaultValue: "regular",
    choices: [
      { value: "regular", label: "ปกติ", priceDelta: 0 },
      { value: "large", label: "ใหญ่", priceDelta: 15 },
    ],
  },
  {
    key: "sweetness",
    label: "ระดับความหวาน",
    defaultValue: "less",
    choices: [
      { value: "normal", label: "หวานปกติ", priceDelta: 0 },
      { value: "less", label: "หวานน้อย", priceDelta: 0 },
      { value: "none", label: "ไม่หวาน", priceDelta: 0 },
    ],
  },
  {
    key: "topping",
    label: "เพิ่มท็อปปิ้ง",
    defaultValue: "none",
    choices: [
      { value: "none", label: "ไม่เพิ่ม", priceDelta: 0 },
      { value: "espresso_shot", label: "ช็อตเอสเพรสโซ", priceDelta: 15 },
      { value: "oat_milk", label: "โอ๊ตมิลก์", priceDelta: 20 },
    ],
  },
];

export const diningOptionLabels: Record<DiningOption, string> = {
  dine_in: "ทานที่ร้าน",
  takeaway: "สั่งกลับบ้าน",
};

/** The default choice of every option group on the item. */
export function defaultSelections(item: MenuItem): OptionSelections {
  return Object.fromEntries(
    item.optionGroups.map((group) => [group.key, group.defaultValue]),
  );
}

/** The chosen option per group (falls back to the group's default). */
export function chosenOptions(item: MenuItem, selections: OptionSelections) {
  return item.optionGroups.map((group) => {
    const value = selections[group.key] ?? group.defaultValue;
    return (
      group.choices.find((choice) => choice.value === value) ??
      group.choices[0]
    );
  });
}

/** Thai summary of the chosen options, e.g. "ใหญ่ · หวานน้อย · โอ๊ตมิลก์". */
export function describeOptions(
  item: MenuItem,
  selections: OptionSelections,
): string {
  return chosenOptions(item, selections)
    .filter(Boolean)
    .map((choice) => choice.label)
    .join(" · ");
}
