import { useCart } from "@/context/cart-context";
import { colors } from "@/theme/colors";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

/** Floating button that opens the cart. */
export function CartButton() {
  const { count } = useCart();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`ตะกร้า ${count} รายการ`}
      onPress={() => router.push("/cart")}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.label}>ตะกร้า</Text>
      <View style={styles.badge}>
        <Text style={styles.count}>{count}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: colors.primaryDark,
    borderRadius: 25,
    paddingVertical: 13,
    paddingHorizontal: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  pressed: { opacity: 0.8 },
  label: { color: colors.white, fontWeight: "800" },
  badge: {
    backgroundColor: colors.white,
    minWidth: 22,
    height: 22,
    paddingHorizontal: 5,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  count: { color: colors.primaryDark, fontSize: 13, fontWeight: "900" },
});
