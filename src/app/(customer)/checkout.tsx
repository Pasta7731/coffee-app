import { ChoiceGroup } from "@/components/ChoiceGroup";
import { ClosedNotice, useShopStatusText } from "@/components/ShopStatusCard";
import { Button, SectionTitle, TextField } from "@/components/ui";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { useMenu } from "@/context/menu-context";
import { useShop } from "@/context/shop-context";
import { describeOptions, diningOptionLabels } from "@/data/options";
import { formatBaht } from "@/lib/format";
import { lineTotal } from "@/lib/price";
import { isValidPhone, normalizePhone, phoneError } from "@/lib/validate";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { DiningOption } from "@/types";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const diningChoices = (Object.keys(diningOptionLabels) as DiningOption[]).map(
  (value) => ({ value, label: diningOptionLabels[value] }),
);

export default function CheckoutScreen() {
  const { cart, total, clearCart } = useCart();
  const { isOpen } = useShop();
  const { findItem } = useMenu();
  const { profile } = useAuth();
  const status = useShopStatusText();
  // null = not edited: members see their profile values pre-filled.
  const [nameInput, setName] = useState<string | null>(null);
  const [phoneInput, setPhone] = useState<string | null>(null);
  const name = nameInput ?? profile?.displayName ?? "";
  const phone = phoneInput ?? profile?.phone ?? "";
  const [note, setNote] = useState("");
  const [dining, setDining] = useState<DiningOption | null>(null);

  const unavailableItems = cart.filter(
    (entry) => findItem(entry.item.id)?.available === false,
  );
  const blocker = !cart.length
    ? "ตะกร้ายังว่างอยู่"
    : !isOpen
      ? `${status.title} ยืนยันออเดอร์ได้เมื่อร้านเปิด (${status.subtitle})`
      : unavailableItems.length
        ? `มีเมนูที่หมดชั่วคราว: ${unavailableItems
            .map((entry) => entry.item.thaiName)
            .join(", ")} กรุณานำออกจากตะกร้าก่อน`
        : null;
  const phoneOk = isValidPhone(phone);
  const canConfirm = !blocker && !!name.trim() && phoneOk && dining !== null;

  const order = () => {
    if (!canConfirm || !dining) return;
    const orderTotal = total;
    clearCart();
    router.replace({
      pathname: "/confirmation",
      params: {
        name: name.trim(),
        phone: normalizePhone(phone),
        dining,
        total: String(orderTotal),
      },
    });
  };

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.notice}>
          <ClosedNotice />
        </View>
        <View style={styles.payment}>
          <Text style={styles.paymentTitle}>ชำระเงินที่ร้าน</Text>
          <Text style={styles.paymentText}>
            ออเดอร์จะเริ่มทำเมื่อร้านกดรับแล้ว กรุณามารับภายในเวลาที่แจ้ง
          </Text>
        </View>

        <SectionTitle title="รับที่ร้านแบบไหน" />
        <ChoiceGroup choices={diningChoices} value={dining} onChange={setDining} />

        <SectionTitle title="ข้อมูลผู้รับ" />
        {profile ? (
          <Text style={styles.formHint}>กรอกจากบัญชีของคุณแล้ว แก้ไขได้</Text>
        ) : (
          <Text style={styles.formHint}>
            มีบัญชีแล้ว?{" "}
            <Text style={styles.link} onPress={() => router.push("/login")}>
              เข้าสู่ระบบ
            </Text>{" "}
            เพื่อไม่ต้องกรอกทุกครั้ง
          </Text>
        )}
        <TextField
          label="ชื่อสำหรับเรียกเมื่อรับเครื่องดื่ม"
          value={name}
          onChangeText={setName}
          placeholder="เช่น มายด์"
        />
        <TextField
          label="เบอร์ติดต่อ"
          value={phone}
          onChangeText={setPhone}
          placeholder="08x-xxx-xxxx"
          keyboardType="phone-pad"
          maxLength={12}
          error={phone.trim() && !phoneOk ? phoneError : null}
        />
        <TextField
          label="หมายเหตุเพิ่มเติม (ถ้ามี)"
          value={note}
          onChangeText={setNote}
          placeholder="เช่น ไม่ใส่นมข้นหวาน"
        />

        <SectionTitle title="สรุปคำสั่งซื้อ" />
        {cart.map((entry) => (
          <View key={entry.id} style={styles.summaryRow}>
            <View style={styles.summaryText}>
              <Text style={styles.summaryName}>
                {entry.quantity}× {entry.item.thaiName}
              </Text>
              {entry.item.optionGroups.length > 0 && (
                <Text style={styles.summaryOptions}>
                  {describeOptions(entry.item, entry.selections)}
                </Text>
              )}
            </View>
            <Text style={styles.summaryPrice}>
              {formatBaht(lineTotal(entry))}
            </Text>
          </View>
        ))}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>ยอดรวม</Text>
          <Text style={[shared.price, styles.total]}>{formatBaht(total)}</Text>
        </View>

        {blocker && (
          <View style={styles.blocker}>
            <Text style={styles.blockerText}>{blocker}</Text>
          </View>
        )}
        <View style={styles.footer}>
          <Button
            disabled={!canConfirm}
            label="ยืนยันและส่งออเดอร์"
            onPress={order}
          />
          {!blocker && !canConfirm && (
            <Text style={styles.hint}>
              กรุณาเลือกทานที่ร้านหรือสั่งกลับบ้าน และกรอกชื่อกับเบอร์ติดต่อ
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 36 },
  notice: { marginBottom: 12 },
  formHint: { color: colors.muted, marginTop: -6, marginBottom: 14 },
  link: { color: colors.primaryDark, fontWeight: "800" },
  payment: {
    padding: 17,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
  },
  paymentTitle: { color: colors.primaryDark, fontWeight: "800" },
  paymentText: { color: colors.muted, marginTop: 5, lineHeight: 20 },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 10,
  },
  summaryText: { flex: 1 },
  summaryName: { color: colors.ink },
  summaryOptions: { color: colors.muted, fontSize: 12, marginTop: 2 },
  summaryPrice: { color: colors.ink, fontWeight: "700" },
  totalRow: {
    borderTopWidth: 1,
    borderColor: colors.line,
    marginTop: 7,
    paddingTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: { color: colors.ink, fontSize: 18, fontWeight: "800" },
  total: { fontSize: 21, fontWeight: "900" },
  blocker: {
    marginTop: 20,
    padding: 14,
    borderRadius: 14,
    backgroundColor: colors.closed,
  },
  blockerText: { color: colors.ink, fontWeight: "700" },
  footer: { marginTop: 30, gap: 10 },
  hint: { color: colors.muted, fontSize: 13, textAlign: "center" },
});
