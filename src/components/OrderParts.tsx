import { formatBaht } from "@/lib/format";
import { orderStatusLabels, orderSteps, paymentLabels } from "@/services/orders";
import { colors } from "@/theme/colors";
import type { Order, OrderStatus } from "@/types";
import { StyleSheet, Text, View } from "react-native";

const statusColors: Record<OrderStatus, { bg: string; fg: string }> = {
  pending: { bg: colors.closed, fg: colors.ink },
  preparing: { bg: colors.primarySoft, fg: colors.primaryDark },
  ready: { bg: colors.readySoft, fg: colors.ready },
  completed: { bg: colors.milkTeaSoft, fg: colors.muted },
  cancelled: { bg: colors.milkTeaSoft, fg: colors.error },
};

export function StatusPill({ status }: { status: OrderStatus }) {
  const tone = statusColors[status];
  return (
    <View style={[styles.pill, { backgroundColor: tone.bg }]}>
      <Text style={[styles.pillText, { color: tone.fg }]}>
        {orderStatusLabels[status]}
      </Text>
    </View>
  );
}

/** "พร้อมเพย์ (QR) · จ่ายแล้ว" / "จ่ายที่ร้าน · ยังไม่จ่าย" */
export function PaymentPill({ order }: { order: Order }) {
  return (
    <View
      style={[
        styles.pill,
        { backgroundColor: order.paid ? colors.readySoft : colors.closed },
      ]}
    >
      <Text
        style={[
          styles.pillText,
          { color: order.paid ? colors.ready : colors.ink },
        ]}
      >
        {paymentLabels[order.paymentMethod]} ·{" "}
        {order.paid ? "จ่ายแล้ว" : "ยังไม่จ่าย"}
      </Text>
    </View>
  );
}

/** Four dots: รอรับออเดอร์ → กำลังทำ → พร้อมรับ → รับแล้ว. */
export function StatusSteps({ status }: { status: OrderStatus }) {
  const current = orderSteps.indexOf(status);
  return (
    <View style={styles.steps}>
      {orderSteps.map((step, index) => {
        const done = index <= current;
        return (
          <View key={step} style={styles.step}>
            <View
              style={[
                styles.dot,
                done && styles.dotDone,
                index === current && styles.dotCurrent,
              ]}
            />
            <Text style={[styles.stepLabel, done && styles.stepLabelDone]}>
              {orderStatusLabels[step]}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

/** Items, options and total of an order. */
export function OrderLines({ order }: { order: Order }) {
  return (
    <View style={styles.lines}>
      {order.lines.map((line, index) => (
        <View key={index} style={styles.line}>
          <View style={styles.lineText}>
            <Text style={styles.lineName}>
              {line.quantity}× {line.thaiName}
            </Text>
            {line.optionsText ? (
              <Text style={styles.lineOptions}>{line.optionsText}</Text>
            ) : null}
          </View>
          <Text style={styles.linePrice}>
            {formatBaht(line.unitPrice * line.quantity)}
          </Text>
        </View>
      ))}
      {order.note ? <Text style={styles.note}>หมายเหตุ: {order.note}</Text> : null}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>ยอดรวม</Text>
        <Text style={styles.total}>{formatBaht(order.total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 99,
  },
  pillText: { fontWeight: "800", fontSize: 12 },
  steps: { flexDirection: "row", justifyContent: "space-between" },
  step: { flex: 1, alignItems: "center", gap: 6 },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.line,
  },
  dotDone: { backgroundColor: colors.milkTea },
  dotCurrent: {
    backgroundColor: colors.primary,
    transform: [{ scale: 1.3 }],
  },
  stepLabel: { color: colors.muted, fontSize: 12, textAlign: "center" },
  stepLabelDone: { color: colors.ink, fontWeight: "800" },
  lines: { gap: 8 },
  line: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  lineText: { flex: 1 },
  lineName: { color: colors.ink },
  lineOptions: { color: colors.muted, fontSize: 12, marginTop: 2 },
  linePrice: { color: colors.ink, fontWeight: "700" },
  note: { color: colors.primaryDark, fontWeight: "700" },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderColor: colors.line,
    paddingTop: 10,
    marginTop: 2,
  },
  totalLabel: { color: colors.ink, fontWeight: "800" },
  total: { color: colors.primaryDark, fontWeight: "900", fontSize: 17 },
});
