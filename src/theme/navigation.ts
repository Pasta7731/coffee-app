import { colors } from "./colors";

/** Shared Stack header options so every header uses the app palette. */
export const stackScreenOptions = {
  headerShadowVisible: false,
  headerStyle: { backgroundColor: colors.cream },
  headerTintColor: colors.primary,
  headerTitleStyle: { fontWeight: "700" as const, color: colors.ink },
  headerBackButtonDisplayMode: "minimal" as const,
  contentStyle: { backgroundColor: colors.cream },
};
