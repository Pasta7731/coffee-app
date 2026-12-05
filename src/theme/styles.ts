import { StyleSheet } from "react-native";

import { colors } from "./colors";

/** Shared layout styles used by several screens. */
export const shared = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  card: {
    backgroundColor: colors.paper,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
  },
  row: { flexDirection: "row", alignItems: "center" },
  wrapRow: { flexDirection: "row", flexWrap: "wrap", gap: 9 },
  muted: { color: colors.muted },
  price: { color: colors.primaryDark, fontWeight: "800" },
});
