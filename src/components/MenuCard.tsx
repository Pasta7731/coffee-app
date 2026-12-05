import { formatBaht } from "@/lib/format";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { MenuItem } from "@/types";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { ItemThumb } from "./ItemThumb";

type MenuCardProps = {
  item: MenuItem;
  /** Owner has hidden the item. */
  available: boolean;
  /** Shop is taking orders. */
  shopOpen: boolean;
};

/** One row in the menu list. Opens the item screen when it can be ordered. */
export function MenuCard({ item, available, shopOpen }: MenuCardProps) {
  const orderable = available && shopOpen;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !orderable }}
      disabled={!orderable}
      onPress={() =>
        router.push({ pathname: "/item/[id]", params: { id: item.id } })
      }
      style={({ pressed }) => [
        shared.card,
        styles.card,
        !orderable && styles.dimmed,
        pressed && styles.pressed,
      ]}
    >
      <ItemThumb item={item} size={72} />
      <View style={styles.body}>
        <View style={[shared.row, styles.titleRow]}>
          <Text style={styles.name}>{item.thaiName}</Text>
          {item.isNew && <Text style={styles.badge}>NEW</Text>}
        </View>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={[shared.price, styles.price]}>
          {formatBaht(item.price)}{" "}
          <Text style={styles.hint}>
            · {available ? "แตะเพื่อเลือก" : "หมดชั่วคราว"}
          </Text>
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 14,
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },
  dimmed: { opacity: 0.55 },
  pressed: { opacity: 0.75 },
  body: { flex: 1 },
  titleRow: { gap: 6 },
  name: { color: colors.ink, fontWeight: "800", fontSize: 17 },
  badge: { color: colors.primaryDark, fontWeight: "800", fontSize: 11 },
  description: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 4 },
  price: { marginTop: 10 },
  hint: { color: colors.muted, fontWeight: "400" },
});
