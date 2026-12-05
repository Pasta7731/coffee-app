import { ItemImage } from "@/components/ItemImage";
import { useShopStatusText } from "@/components/ShopStatusCard";
import { Button, Chip, SectionTitle } from "@/components/ui";
import { WeeklyHoursList } from "@/components/WeeklyHoursList";
import { useMenu } from "@/context/menu-context";
import { useShop } from "@/context/shop-context";
import { firebaseErrorMessage } from "@/lib/auth-errors";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { OpenMode } from "@/types";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const openModes: { value: OpenMode; label: string }[] = [
  { value: "auto", label: "ตามเวลาเปิด-ปิด" },
  { value: "open", label: "เปิดร้าน" },
  { value: "closed", label: "ปิดร้าน" },
];

export default function OwnerDashboard() {
  const { isOpen, openMode, setOpenMode, loading, exists, seedDatabase } =
    useShop();
  const { items, setAvailable } = useMenu();
  const status = useShopStatusText();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Runs a Firestore write and shows a Thai message if it fails. */
  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (writeError) {
      setError(firebaseErrorMessage(writeError));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
      >
        {error && <Text style={styles.error}>{error}</Text>}

        {!loading && !exists && (
          <View style={[shared.card, styles.seedCard]}>
            <Text style={styles.seedTitle}>ยังไม่มีข้อมูลร้านในระบบ</Text>
            <Text style={styles.statusText}>
              กดปุ่มนี้ครั้งเดียวเพื่อบันทึกเมนูและเวลาเปิด-ปิดเริ่มต้น
            </Text>
            <View style={styles.modes}>
              <Button
                label="ตั้งค่าข้อมูลเริ่มต้น"
                disabled={busy}
                onPress={() => run(seedDatabase)}
              />
            </View>
          </View>
        )}

        <View
          style={[
            styles.statusCard,
            { backgroundColor: isOpen ? colors.primarySoft : colors.closed },
          ]}
        >
          <Text style={styles.statusLabel}>สถานะร้านตอนนี้</Text>
          <Text style={styles.statusTitle}>{status.title}</Text>
          <Text style={styles.statusText}>
            {isOpen
              ? "ลูกค้าสั่งและยืนยันออเดอร์ได้"
              : "ลูกค้าใส่ตะกร้าได้ แต่ยังยืนยันออเดอร์ไม่ได้"}
          </Text>
          {exists && (
          <View style={[shared.wrapRow, styles.modes]}>
            {openModes.map((mode) => (
              <Chip
                key={mode.value}
                label={mode.label}
                selected={openMode === mode.value}
                onPress={() => run(() => setOpenMode(mode.value))}
              />
            ))}
          </View>
          )}
        </View>

        <SectionTitle title="เมนูที่ขายวันนี้" />
        <Text style={styles.sectionHint}>
          แตะเพื่อซ่อนหรือเปิดขายเมนูนั้นทันที
        </Text>
        {items.map((item) => {
          const active = item.available;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="switch"
              accessibilityState={{ checked: active }}
              disabled={busy}
              onPress={() => run(() => setAvailable(item.id, !active))}
              style={[shared.card, styles.itemRow]}
            >
              <ItemImage item={item} size={44} radius={12} />
              <Text style={styles.itemName}>{item.thaiName}</Text>
              <View
                style={[
                  styles.pill,
                  { backgroundColor: active ? colors.primarySoft : colors.closed },
                ]}
              >
                <Text
                  style={[
                    styles.pillText,
                    { color: active ? colors.primaryDark : colors.muted },
                  ]}
                >
                  {active ? "กำลังขาย" : "ซ่อนอยู่"}
                </Text>
              </View>
            </Pressable>
          );
        })}

        <SectionTitle title="เวลาเปิด-ปิด" />
        <WeeklyHoursList />

        <SectionTitle title="ออเดอร์ล่าสุด" />
        <View style={[shared.card, styles.order]}>
          <Text style={styles.itemName}>G-042 · มายด์</Text>
          <Text style={styles.orderText}>บราวน์ชูการ์ลาเต้ · หวานน้อย</Text>
          <Text style={[shared.price, styles.orderStatus]}>รอรับออเดอร์</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 35 },
  error: {
    color: colors.error,
    fontWeight: "700",
    marginBottom: 12,
  },
  seedCard: { padding: 18, marginBottom: 16 },
  seedTitle: { color: colors.ink, fontSize: 18, fontWeight: "800" },
  statusCard: { borderRadius: 22, padding: 20 },
  statusLabel: { color: colors.muted, fontWeight: "700" },
  statusTitle: {
    color: colors.ink,
    fontSize: 25,
    fontWeight: "900",
    marginTop: 5,
  },
  statusText: { color: colors.muted, marginTop: 5 },
  modes: { marginTop: 17 },
  sectionHint: { color: colors.muted, marginTop: -7, marginBottom: 12 },
  itemRow: {
    padding: 15,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 9,
  },
  itemName: { color: colors.ink, fontWeight: "800", flex: 1 },
  pill: { paddingHorizontal: 10, paddingVertical: 7, borderRadius: 99 },
  pillText: { fontWeight: "800", fontSize: 12 },
  order: { padding: 16 },
  orderText: { color: colors.muted, marginTop: 5 },
  orderStatus: { marginTop: 11 },
});
