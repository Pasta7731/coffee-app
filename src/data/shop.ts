import type { DayKey, WeeklyHours } from "@/types";

export const shopName = "ร้านละมุน";

/** Day keys indexed by JavaScript's Date#getDay() (0 = Sunday). */
export const dayKeys: DayKey[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

/** Display order on screen: Monday first. */
export const displayDayOrder: DayKey[] = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
];

export const dayLabels: Record<DayKey, string> = {
  sun: "วันอาทิตย์",
  mon: "วันจันทร์",
  tue: "วันอังคาร",
  wed: "วันพุธ",
  thu: "วันพฤหัสบดี",
  fri: "วันศุกร์",
  sat: "วันเสาร์",
};

export const weeklyHours: WeeklyHours = {
  mon: { open: "08:00", close: "18:00", closed: false },
  tue: { open: "08:00", close: "18:00", closed: false },
  wed: { open: "08:00", close: "18:00", closed: false },
  thu: { open: "08:00", close: "18:00", closed: false },
  fri: { open: "08:00", close: "18:00", closed: false },
  sat: { open: "08:00", close: "18:00", closed: false },
  sun: { open: "08:00", close: "18:00", closed: false },
};
