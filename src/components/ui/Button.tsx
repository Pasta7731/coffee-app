import { colors } from "@/theme/colors";
import { Pressable, StyleSheet, Text } from "react-native";

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
};

export function Button({
  label,
  onPress,
  disabled = false,
  variant = "primary",
}: ButtonProps) {
  const secondary = variant === "secondary";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        secondary ? styles.secondary : styles.primary,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: "center",
  },
  primary: { backgroundColor: colors.primaryDark },
  secondary: {
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.primaryDark,
  },
  disabled: { backgroundColor: colors.milkTea, borderColor: colors.milkTea },
  pressed: { opacity: 0.82 },
  label: { color: colors.white, fontSize: 16, fontWeight: "800" },
  secondaryLabel: { color: colors.primaryDark },
});
