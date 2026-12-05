import { useShop } from "@/context/shop-context";
import { formatNextOpening, hoursFor, nextOpening } from "@/lib/hours";
import { colors } from "@/theme/colors";
import { Pressable, StyleSheet, Text, View } from "react-native";

/** Thai title and subtitle for the shop's current status. */
export function useShopStatusText() {
  const { hours, now, isOpen, withinHours, openMode } = useShop();
  if (isOpen) {
    return {
      title: withinHours
        ? `เปิดรับออเดอร์ · ปิด ${hoursFor(hours, now).close}`
        : "เปิดรับออเดอร์",
      subtitle: "รับเครื่องดื่มได้ใน 10–15 นาที",
    };
  }
  if (openMode === "closed") {
    return {
      title: "ร้านปิดชั่วคราว",
      subtitle: "เลือกเมนูใส่ตะกร้าไว้ก่อนได้ สั่งได้เมื่อร้านเปิด",
    };
  }
  const next = nextOpening(hours, now);
  return {
    title: "ร้านปิดแล้ว",
    subtitle: next
      ? `เปิดอีกครั้ง${formatNextOpening(next)}`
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
      <View style={[styles.dot, !isOpen && styles.dotClosed]} />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      {onPress && <Text style={styles.chevron}>›</Text>}
    </Pressable>
  );
}

/** Small banner shown on menu, cart and checkout while the shop is closed. */
export function ClosedNotice() {
  const { isOpen } = useShop();
  const { title, subtitle } = useShopStatusText();
  if (isOpen) return null;
  return (
    <View style={styles.notice}>
      <Text style={styles.noticeTitle}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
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
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  dotClosed: { backgroundColor: colors.muted },
  body: { flex: 1 },
  title: { color: colors.ink, fontWeight: "800", fontSize: 17 },
  subtitle: { color: colors.muted, marginTop: 4 },
  chevron: { color: colors.primary, fontSize: 28 },
  notice: { padding: 14, borderRadius: 14, backgroundColor: colors.closed },
  noticeTitle: { color: colors.ink, fontWeight: "800" },
});
