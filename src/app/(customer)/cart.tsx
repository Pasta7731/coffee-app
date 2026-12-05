import { ItemImage } from "@/components/ItemImage";
import { ClosedNotice } from "@/components/ShopStatusCard";
import { Button } from "@/components/ui";
import { useCart } from "@/context/cart-context";
import { describeOptions } from "@/data/options";
import { formatBaht } from "@/lib/format";
import { lineTotal } from "@/lib/price";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function CartScreen() {
  const { cart, updateQuantity, total } = useCart();

  if (!cart.length) {
    return (
      <View style={[shared.screen, styles.empty]}>
        <Text style={styles.emptyIcon}>🧺</Text>
        <Text style={styles.emptyTitle}>ตะกร้ายังว่างอยู่</Text>
        <Text style={styles.emptyText}>
          เลือกกาแฟหรือขนมที่อยากรับวันนี้ได้เลย
        </Text>
        <View style={styles.emptyButton}>
          <Button label="เลือกเมนู" onPress={() => router.dismissTo("/menu")} />
        </View>
      </View>
    );
  }

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.list}
      >
        <ClosedNotice />
        {cart.map((entry) => (
          <View key={entry.id} style={[shared.card, styles.row]}>
            <ItemImage item={entry.item} size={56} />
            <View style={styles.body}>
              <Text style={styles.name}>{entry.item.thaiName}</Text>
              {entry.item.optionGroups.length > 0 && (
                <Text style={styles.options}>
                  {describeOptions(entry.item, entry.selections)}
                </Text>
              )}
              <Text style={styles.unit}>
                {formatBaht(entry.unitPrice)} / ชิ้น
              </Text>
              <Text style={[shared.price, styles.lineTotal]}>
                {formatBaht(lineTotal(entry))}
              </Text>
            </View>
            <View style={styles.stepper}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="เพิ่มจำนวน"
                hitSlop={8}
                onPress={() => updateQuantity(entry.id, 1)}
              >
                <Text style={styles.stepperButton}>＋</Text>
              </Pressable>
              <Text style={styles.quantity}>{entry.quantity}</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="ลดจำนวน"
                hitSlop={8}
                onPress={() => updateQuantity(entry.id, -1)}
              >
                <Text style={styles.stepperButton}>−</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={shared.muted}>รวมทั้งหมด</Text>
          <Text style={styles.total}>{formatBaht(total)}</Text>
        </View>
        <Button
          label="ไปยืนยันคำสั่งซื้อ"
          onPress={() => router.push("/checkout")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
    gap: 12,
  },
  emptyIcon: { fontSize: 44 },
  emptyTitle: { color: colors.ink, fontSize: 22, fontWeight: "800" },
  emptyText: { color: colors.muted, textAlign: "center" },
  emptyButton: { alignSelf: "stretch", marginTop: 16 },
  list: { padding: 20, gap: 12 },
  row: { padding: 15, flexDirection: "row", gap: 12 },
  body: { flex: 1 },
  name: { color: colors.ink, fontSize: 16, fontWeight: "800" },
  options: { color: colors.muted, fontSize: 13, marginTop: 4 },
  unit: { color: colors.muted, fontSize: 12, marginTop: 4 },
  lineTotal: { marginTop: 5 },
  stepper: { alignItems: "center", justifyContent: "center", gap: 7 },
  stepperButton: { color: colors.primaryDark, fontSize: 21, fontWeight: "700" },
  quantity: { color: colors.ink, fontWeight: "800" },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  total: { color: colors.ink, fontSize: 21, fontWeight: "900" },
});
