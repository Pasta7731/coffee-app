import type { MenuItem } from "@/types";
import { StyleSheet, Text, View } from "react-native";

type ItemThumbProps = {
  item: MenuItem;
  size?: number;
};

/** Coloured square with the menu item's emoji. */
export function ItemThumb({ item, size = 52 }: ItemThumbProps) {
  return (
    <View
      style={[
        styles.thumb,
        {
          width: size,
          height: size,
          borderRadius: size * 0.3,
          backgroundColor: item.color,
        },
      ]}
    >
      <Text style={{ fontSize: size * 0.5 }}>{item.emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  thumb: { alignItems: "center", justifyContent: "center" },
});
