import { useShop } from "@/context/shop-context";
import { dayLabels, displayDayOrder } from "@/data/shop";
import { dayKeyOf } from "@/lib/hours";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import { StyleSheet, Text, View } from "react-native";

/** The full weekly opening hours, with today highlighted. */
export function WeeklyHoursList() {
  const { hours, now } = useShop();
  const today = dayKeyOf(now);
  return (
    <View style={[shared.card, styles.card]}>
      {displayDayOrder.map((day) => {
        const entry = hours[day];
        const isToday = day === today;
        return (
          <View key={day} style={[styles.row, isToday && styles.today]}>
            <Text style={[styles.day, isToday && styles.todayText]}>
              {dayLabels[day]}
              {isToday ? " (วันนี้)" : ""}
            </Text>
            <Text style={[styles.time, isToday && styles.todayText]}>
              {entry.closed ? "ปิด" : `${entry.open} – ${entry.close}`}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { paddingVertical: 6, paddingHorizontal: 6 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  today: { backgroundColor: colors.primarySoft },
  day: { color: colors.ink },
  time: { color: colors.muted, fontVariant: ["tabular-nums"] },
  todayText: { color: colors.ink, fontWeight: "800" },
});
