import { MockQr } from "@/components/MockQr";
import {
  OrderLines,
  PaymentPill,
  StatusPill,
  StatusSteps,
} from "@/components/OrderParts";
import { Button } from "@/components/ui";
import { diningOptionLabels } from "@/data/options";
import { firebaseErrorMessage } from "@/lib/auth-errors";
import { formatBaht } from "@/lib/format";
import { formatOrderNo, useOrder } from "@/services/orders";
import { confirmPromptPay, pickSlip, type PickedSlip } from "@/services/slips";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { Order } from "@/types";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router/stack";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const statusMessages: Record<Order["status"], string> = {
  pending: "ส่งออเดอร์แล้ว รอร้านกดรับ",
  preparing: "ร้านกำลังทำเครื่องดื่มของคุณ",
  ready: "พร้อมแล้ว! มารับที่เคาน์เตอร์ได้เลย",
  completed: "รับเครื่องดื่มแล้ว ขอบคุณที่อุดหนุน",
  cancelled: "ออเดอร์นี้ถูกยกเลิก หากมีข้อสงสัยติดต่อร้านได้เลย",
};

export default function OrderScreen() {
  const { id, placed } = useLocalSearchParams<{ id: string; placed?: string }>();
  const justPlaced = placed === "1";
  const { data: order, loading } = useOrder(id);

  const header = (
    <Stack.Screen
      options={{
        title: order ? `ออเดอร์ ${formatOrderNo(order.orderNo)}` : "ออเดอร์",
        // Right after checkout there is nothing useful to go back to.
        headerBackVisible: !justPlaced,
        gestureEnabled: !justPlaced,
      }}
    />
  );

  if (!order) {
    return (
      <View style={[shared.screen, styles.center]}>
        {header}
        {loading ? (
          <ActivityIndicator color={colors.primary} />
        ) : (
          <Text style={shared.muted}>ไม่พบออเดอร์นี้</Text>
        )}
      </View>
    );
  }

  return (
    <View style={shared.screen}>
      {header}
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
      >
        <View style={[shared.card, styles.card]}>
          <Text style={styles.label}>เลขที่ออเดอร์</Text>
          <Text selectable style={styles.orderNo}>
            {formatOrderNo(order.orderNo)}
          </Text>
          <Text style={styles.message}>{statusMessages[order.status]}</Text>
          {order.status === "cancelled" ? (
            <View style={styles.centerPill}>
              <StatusPill status="cancelled" />
            </View>
          ) : (
            <View style={styles.steps}>
              <StatusSteps status={order.status} />
            </View>
          )}
          <Text style={styles.small}>
            {order.customerName} · {diningOptionLabels[order.dining]}
          </Text>
        </View>

        {order.status !== "cancelled" && <PaymentBox order={order} />}

        <View style={[shared.card, styles.card]}>
          <OrderLines order={order} />
        </View>

        <Button
          variant={justPlaced ? "primary" : "secondary"}
          label="กลับหน้าแรก"
          onPress={() => router.dismissTo("/")}
        />
      </ScrollView>
    </View>
  );
}

/** Mock PromptPay QR, or a note to pay at the counter. */
function PaymentBox({ order }: { order: Order }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [slip, setSlip] = useState<PickedSlip | null>(null);

  const attachSlip = async () => {
    setError(null);
    try {
      const picked = await pickSlip();
      if (picked) setSlip(picked);
    } catch {
      setError("ใช้รูปนี้ไม่ได้ ลองเลือกรูปสลิปอื่น");
    }
  };

  const confirmPaid = async () => {
    setBusy(true);
    setError(null);
    try {
      await confirmPromptPay(order.id, slip);
    } catch (writeError) {
      setError(firebaseErrorMessage(writeError));
    } finally {
      setBusy(false);
    }
  };

  if (order.paid || order.paymentMethod === "counter") {
    return (
      <View style={[shared.card, styles.card]}>
        <PaymentPill order={order} />
        {!order.paid && (
          <Text style={styles.payText}>
            จ่าย {formatBaht(order.total)} ที่เคาน์เตอร์ตอนรับเครื่องดื่ม
          </Text>
        )}
        {order.hasSlip && <Text style={styles.payText}>แนบสลิปแล้ว</Text>}
      </View>
    );
  }

  return (
    <View style={[shared.card, styles.card, styles.qrCard]}>
      <Text style={styles.payTitle}>สแกนจ่ายด้วยพร้อมเพย์</Text>
      <Text style={styles.amount}>{formatBaht(order.total)}</Text>
      <MockQr seed={order.id} />
      <Text style={styles.demo}>
        โหมดทดลองสำหรับโปรเจกต์ ไม่มีการตัดเงินจริง
      </Text>
      {slip ? (
        <View style={styles.slipRow}>
          <Image source={slip.dataUri} contentFit="cover" style={styles.slipThumb} />
          <Text style={styles.slipText}>แนบสลิปแล้ว</Text>
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => setSlip(null)}
          >
            <Text style={styles.slipRemove}>ลบ</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable accessibilityRole="button" hitSlop={8} onPress={attachSlip}>
          <Text style={styles.slipLink}>＋ แนบสลิป (ไม่บังคับ)</Text>
        </Pressable>
      )}
      {error && <Text style={styles.error}>{error}</Text>}
      <View style={styles.payButton}>
        <Button
          label={busy ? "กำลังยืนยัน..." : "ฉันจ่ายแล้ว"}
          disabled={busy}
          onPress={confirmPaid}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { justifyContent: "center", alignItems: "center" },
  content: { padding: 20, paddingBottom: 40, gap: 14 },
  card: { padding: 18, gap: 8 },
  label: { color: colors.muted, textAlign: "center" },
  orderNo: {
    color: colors.primary,
    textAlign: "center",
    fontSize: 40,
    fontWeight: "900",
    fontVariant: ["tabular-nums"],
  },
  message: {
    color: colors.ink,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
  },
  steps: { marginTop: 14, marginBottom: 6 },
  centerPill: { alignItems: "center", marginTop: 6 },
  small: { color: colors.muted, textAlign: "center", fontSize: 13 },
  qrCard: { alignItems: "center" },
  payTitle: { color: colors.ink, fontSize: 17, fontWeight: "800" },
  amount: { color: colors.primaryDark, fontSize: 26, fontWeight: "900" },
  payText: { color: colors.ink },
  demo: { color: colors.muted, fontSize: 12, textAlign: "center" },
  error: { color: colors.error, fontWeight: "700" },
  payButton: { alignSelf: "stretch", marginTop: 6 },
  slipLink: { color: colors.primaryDark, fontWeight: "800", paddingVertical: 4 },
  slipRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  slipThumb: { width: 44, height: 60, borderRadius: 6 },
  slipText: { color: colors.ink, fontWeight: "700" },
  slipRemove: { color: colors.error, fontWeight: "700" },
});
