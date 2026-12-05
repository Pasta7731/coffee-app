import { ItemThumb } from "@/components/ItemThumb";
import { useShopStatusText } from "@/components/ShopStatusCard";
import { Button, SectionTitle } from "@/components/ui";
import { WeeklyHoursList } from "@/components/WeeklyHoursList";
import { useShop } from "@/context/shop-context";
import { menuItems } from "@/data/menu";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function OwnerDashboard() {
  const {
    isOpen,
    withinHours,
    ordersPaused,
    toggleOrdersPaused,
    isAvailable,
    toggleAvailability,
  } = useShop();
  const status = useShopStatusText();

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
      >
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
              ? "ลูกค้าสามารถสั่งล่วงหน้าได้"
              : "ลูกค้าจะดูเมนูได้ แต่สั่งไม่ได้"}
          </Text>
          {!withinHours && (
            <Text style={styles.statusText}>
              ตอนนี้อยู่นอกเวลาเปิดร้าน · {status.subtitle}
            </Text>
          )}
          <View style={styles.statusButton}>
            <Button
              label={
                ordersPaused ? "กลับมารับออเดอร์" : "หยุดรับออเดอร์ชั่วคราว"
              }
              onPress={toggleOrdersPaused}
            />
          </View>
        </View>

        <SectionTitle title="เมนูที่ขายวันนี้" />
        <Text style={styles.sectionHint}>
          แตะเพื่อซ่อนหรือเปิดขายเมนูนั้นทันที
        </Text>
        {menuItems.map((item) => {
          const active = isAvailable(item.id);
          return (
            <Pressable
              key={item.id}
              accessibilityRole="switch"
              accessibilityState={{ checked: active }}
              onPress={() => toggleAvailability(item.id)}
              style={[shared.card, styles.itemRow]}
            >
              <ItemThumb item={item} size={44} />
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
  statusCard: { borderRadius: 22, padding: 20 },
  statusLabel: { color: colors.muted, fontWeight: "700" },
  statusTitle: {
    color: colors.ink,
    fontSize: 25,
    fontWeight: "900",
    marginTop: 5,
  },
  statusText: { color: colors.muted, marginTop: 5 },
  statusButton: { marginTop: 17 },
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
