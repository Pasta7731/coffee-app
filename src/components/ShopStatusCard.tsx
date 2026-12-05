import { useShop } from "@/context/shop-context";
import { formatNextOpening, hoursFor, nextOpening } from "@/lib/hours";
import { colors } from "@/theme/colors";
import { Pressable, StyleSheet, Text, View } from "react-native";

/** Thai title and subtitle for the shop's current status. */
export function useShopStatusText() {
  const { hours, now, isOpen, withinHours } = useShop();
  if (isOpen) {
    return {
      title: `เปิดรับออเดอร์ · ปิด ${hoursFor(hours, now).close}`,
      subtitle: "รับเครื่องดื่มได้ใน 10–15 นาที",
    };
  }
  if (withinHours) {
    return {
      title: "ปิดรับออเดอร์ชั่วคราว",
      subtitle: "ร้านหยุดรับออเดอร์สักครู่ ดูเมนูไว้ก่อนได้",
    };
  }
  const next = nextOpening(hours, now);
  return {
    title: "ร้านปิดแล้ว",
    subtitle: next
      ? `เปิดรับอีกครั้ง${formatNextOpening(next)}`
      : "ยังไม่มีกำหนดเปิดร้าน",
  };
}

type ShopStatusCardProps = { onPress?: () => void };

export function ShopStatusCard({ onPress }: ShopStatusCardProps) {
  const { isOpen } = useShop();
  const { title, subtitle } = useShopStatusText();
  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: isOpen ? colors.primarySoft : colors.closed },
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.icon}>{isOpen ? "◷" : "◌"}</Text>
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      {onPress && <Text style={styles.chevron}>›</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 22,
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },
  pressed: { opacity: 0.8 },
  icon: { fontSize: 27, color: colors.primary },
  body: { flex: 1 },
  title: { color: colors.ink, fontWeight: "800", fontSize: 17 },
  subtitle: { color: colors.muted, marginTop: 4 },
  chevron: { color: colors.primary, fontSize: 28 },
});
