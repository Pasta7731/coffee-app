import { Button } from "@/components/ui";
import { diningOptionLabels } from "@/data/options";
import { formatBaht } from "@/lib/format";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { DiningOption } from "@/types";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const isDiningOption = (value: unknown): value is DiningOption =>
  typeof value === "string" && value in diningOptionLabels;

export default function ConfirmationScreen() {
  const { name, dining, total } = useLocalSearchParams<{
    name?: string;
    dining?: string;
    total?: string;
  }>();
  const orderTotal = Number(total);

  return (
    <View style={[shared.screen, styles.screen]}>
      <View style={styles.check}>
        <Text style={styles.checkMark}>✓</Text>
      </View>
      <Text style={styles.title}>ส่งออเดอร์แล้ว!</Text>
      <Text style={styles.subtitle}>
        ขอบคุณ {name || "คุณ"}
        {`\n`}ร้านจะเริ่มทำหลังจากกดรับออเดอร์
      </Text>
      <View style={[shared.card, styles.card]}>
        <Text style={styles.centerMuted}>เลขที่ออเดอร์</Text>
        <Text selectable style={styles.orderNo}>
          G-042
        </Text>
        {isDiningOption(dining) && (
          <View style={styles.diningPill}>
            <Text style={styles.diningText}>{diningOptionLabels[dining]}</Text>
          </View>
        )}
        {Number.isFinite(orderTotal) && orderTotal > 0 && (
          <Text style={styles.center}>ยอดรวม {formatBaht(orderTotal)}</Text>
        )}
        <Text style={styles.center}>คาดว่ารับได้ใน 10–15 นาที</Text>
        <Text style={[styles.centerMuted, styles.small]}>
          ชำระเงินที่เคาน์เตอร์เมื่อรับสินค้า
        </Text>
      </View>
      <View style={styles.footer}>
        <Button label="กลับหน้าแรก" onPress={() => router.dismissTo("/")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { alignItems: "center", justifyContent: "center", padding: 28 },
  check: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  checkMark: { color: colors.primary, fontSize: 42 },
  title: { color: colors.ink, fontSize: 27, fontWeight: "900", marginTop: 25 },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    textAlign: "center",
    lineHeight: 23,
    marginTop: 10,
  },
  card: { width: "100%", borderRadius: 20, padding: 20, marginTop: 30, gap: 8 },
  center: { color: colors.ink, textAlign: "center" },
  centerMuted: { color: colors.muted, textAlign: "center" },
  small: { fontSize: 13 },
  orderNo: {
    color: colors.primary,
    textAlign: "center",
    fontSize: 29,
    fontWeight: "900",
    fontVariant: ["tabular-nums"],
  },
  diningPill: {
    alignSelf: "center",
    backgroundColor: colors.primarySoft,
    borderRadius: 99,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginVertical: 4,
  },
  diningText: { color: colors.primaryDark, fontWeight: "800" },
  footer: { alignSelf: "stretch", marginTop: 32 },
});
