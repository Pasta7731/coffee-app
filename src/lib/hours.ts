import { dayKeys, dayLabels } from "@/data/shop";
import type { DayHours, DayKey, WeeklyHours } from "@/types";

/** "08:30" -> 510 (minutes after midnight). */
export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

const minutesOf = (date: Date) => date.getHours() * 60 + date.getMinutes();

export const dayKeyOf = (date: Date): DayKey => dayKeys[date.getDay()];

export function hoursFor(hours: WeeklyHours, date: Date): DayHours {
  return hours[dayKeyOf(date)];
}

/** True when `now` is inside today's opening hours (open inclusive, close exclusive). */
export function isOpenNow(hours: WeeklyHours, now: Date): boolean {
  const today = hoursFor(hours, now);
  if (today.closed) return false;
  const current = minutesOf(now);
  return current >= toMinutes(today.open) && current < toMinutes(today.close);
}

export type NextOpening = {
  day: DayKey;
  /** 0 = later today, 1 = tomorrow, ... */
  daysAhead: number;
  time: string;
};

/**
 * The next time the shop opens after `now`, or null if every day is closed.
 * When the shop is open now, this is the opening after today's close.
 */
export function nextOpening(hours: WeeklyHours, now: Date): NextOpening | null {
  const current = minutesOf(now);
  for (let daysAhead = 0; daysAhead <= 7; daysAhead++) {
    const day = dayKeys[(now.getDay() + daysAhead) % 7];
    const entry = hours[day];
    if (entry.closed) continue;
    if (daysAhead === 0 && current >= toMinutes(entry.open)) continue;
    return { day, daysAhead, time: entry.open };
  }
  return null;
}

/** Thai label such as "วันนี้ 08:00", "พรุ่งนี้ 08:00" or "วันจันทร์ 08:00". */
export function formatNextOpening(opening: NextOpening): string {
  const when =
    opening.daysAhead === 0
      ? "วันนี้"
      : opening.daysAhead === 1
        ? "พรุ่งนี้"
        : dayLabels[opening.day];
  return `${when} ${opening.time}`;
}
