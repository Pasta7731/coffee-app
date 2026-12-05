import { colors } from "@/theme/colors";
import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type SectionTitleProps = { title: string; action?: ReactNode };

export function SectionTitle({ title, action }: SectionTitleProps) {
  return (
    <View style={styles.row}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginTop: 28,
    marginBottom: 14,
  },
  title: { fontSize: 23, lineHeight: 29, color: colors.ink, fontWeight: "800" },
});
