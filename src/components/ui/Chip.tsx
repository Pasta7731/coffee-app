import { colors } from "@/theme/colors";
import { Pressable, StyleSheet, Text } from "react-native";

type ChipProps = {
  label: string;
  selected?: boolean;
  onPress: () => void;
};

export function Chip({ label, selected = false, onPress }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, selected && styles.selectedLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 99,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
  },
  selected: {
    backgroundColor: colors.primaryDark,
    borderColor: colors.primaryDark,
  },
  pressed: { opacity: 0.72 },
  label: { color: colors.ink, fontWeight: "700" },
  selectedLabel: { color: colors.white },
});
