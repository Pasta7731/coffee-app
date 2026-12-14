import { PaymentPill, StatusPill } from "@/components/OrderParts";
import { Button } from "@/components/ui";
import { useAuth } from "@/context/auth-context";
import { formatBaht } from "@/lib/format";
import { formatOrderNo, isActiveOrder, useMyOrders } from "@/services/orders";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { Order } from "@/types";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const formatTime = (millis: number) =>
  new Date(millis).toLocaleString("th-TH", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function MyOrdersScreen() {
  const { user } = useAuth();
  const { data: orders, loading } = useMyOrders(user?.uid ?? null);

  if (loading && user) {
    return (
      <View style={[shared.screen, styles.empty]}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (!orders.length) {
    return (
      <View style={[shared.screen, styles.empty]}>
        <Text style={styles.emptyIcon}>🧾</Text>
        <Text style={styles.emptyTitle}>ยังไม่มีออเดอร์</Text>
        <View style={styles.emptyButton}>
          <Button label="เลือกเมนู" onPress={() => router.navigate("/menu")} />
        </View>
      </View>
    );
  }

  const active = orders.filter(isActiveOrder);
  const past = orders.filter((order) => !isActiveOrder(order));

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.list}
      >
        {active.length > 0 && <Text style={styles.heading}>กำลังดำเนินการ</Text>}
        {active.map((order) => (
          <OrderRow key={order.id} order={order} />
        ))}
        {past.length > 0 && <Text style={styles.heading}>ที่ผ่านมา</Text>}
        {past.map((order) => (
          <OrderRow key={order.id} order={order} />
        ))}
      </ScrollView>
    </View>
  );
}

function OrderRow({ order }: { order: Order }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() =>
        router.push({ pathname: "/order/[id]", params: { id: order.id } })
      }
      style={({ pressed }) => [shared.card, styles.row, pressed && styles.pressed]}
    >
      <View style={styles.rowTop}>
        <Text style={styles.orderNo}>{formatOrderNo(order.orderNo)}</Text>
        <Text style={shared.muted}>{formatTime(order.createdAt)}</Text>
      </View>
      <Text numberOfLines={1} style={styles.items}>
        {order.lines.map((line) => `${line.quantity}× ${line.thaiName}`).join(", ")}
      </Text>
      <View style={[shared.wrapRow, styles.pills]}>
        <StatusPill status={order.status} />
        {order.status !== "cancelled" && <PaymentPill order={order} />}
        <Text style={[shared.price, styles.total]}>{formatBaht(order.total)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  empty: { justifyContent: "center", alignItems: "center", padding: 28, gap: 12 },
  emptyIcon: { fontSize: 44 },
  emptyTitle: { color: colors.ink, fontSize: 22, fontWeight: "800" },
  emptyButton: { alignSelf: "stretch", marginTop: 16 },
  list: { padding: 20, gap: 10 },
  heading: { color: colors.muted, fontWeight: "800", marginTop: 6 },
  row: { padding: 15, gap: 6 },
  pressed: { opacity: 0.75 },
  rowTop: { flexDirection: "row", justifyContent: "space-between" },
  orderNo: { color: colors.primary, fontSize: 18, fontWeight: "900" },
  items: { color: colors.ink },
  pills: { alignItems: "center", marginTop: 4 },
  total: { marginLeft: "auto" },
});
