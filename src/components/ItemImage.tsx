import { colors } from "@/theme/colors";
import type { MenuItem } from "@/types";
import { Image } from "expo-image";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

type ItemImageProps = {
  item: MenuItem;
  /** Square size in px. Leave out and pass `style` to size it yourself. */
  size?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
};

/** The item's photo, or a plain cup placeholder when it has none. */
export function ItemImage({ item, size, radius = 14, style }: ItemImageProps) {
  const box = [
    size ? { width: size, height: size } : null,
    { borderRadius: radius },
    styles.box,
    style,
  ];
  if (item.image) {
    return (
      <View style={box}>
        <Image
          source={item.image}
          contentFit="cover"
          transition={150}
          accessibilityLabel={item.thaiName}
          style={StyleSheet.absoluteFill}
        />
      </View>
    );
  }
  return (
    <View style={[box, styles.placeholder]} accessibilityLabel={item.thaiName}>
      <CupIcon scale={size ? Math.min(1, size / 90) : 1} />
    </View>
  );
}

/** A simple cup drawn with views (no emoji). */
function CupIcon({ scale }: { scale: number }) {
  const s = (value: number) => value * scale;
  return (
    <View style={[styles.cupRow, { marginLeft: s(10) }]}>
      <View
        style={[
          styles.cupBody,
          {
            width: s(30),
            height: s(26),
            borderWidth: s(3.5),
            borderBottomLeftRadius: s(12),
            borderBottomRightRadius: s(12),
            borderTopLeftRadius: s(3),
            borderTopRightRadius: s(3),
          },
        ]}
      />
      <View
        style={[
          styles.cupHandle,
          {
            width: s(11),
            height: s(13),
            borderWidth: s(3.5),
            borderRadius: s(6),
            marginLeft: -s(2),
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { overflow: "hidden" },
  placeholder: {
    backgroundColor: colors.milkTeaSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  cupRow: { flexDirection: "row", alignItems: "center" },
  cupBody: { borderColor: colors.milkTea },
  cupHandle: { borderColor: colors.milkTea, borderLeftWidth: 0 },
});
