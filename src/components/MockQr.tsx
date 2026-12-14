import { colors } from "@/theme/colors";
import { StyleSheet, View } from "react-native";

const SIZE = 21;

/** Small deterministic hash so the same order always shows the same pattern. */
function seeded(seed: string) {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  return () => {
    state = Math.imul(state ^ (state >>> 15), 2246822507);
    state = Math.imul(state ^ (state >>> 13), 3266489909);
    return ((state ^= state >>> 16) >>> 0) / 4294967296;
  };
}

/** The three big squares in the corners of a QR code. */
function inFinder(row: number, col: number) {
  const corners = [
    [0, 0],
    [0, SIZE - 7],
    [SIZE - 7, 0],
  ];
  for (const [top, left] of corners) {
    const r = row - top;
    const c = col - left;
    if (r >= 0 && r < 7 && c >= 0 && c < 7) {
      const ring = Math.min(r, c, 6 - r, 6 - c);
      return { inside: true, dark: ring !== 1 };
    }
  }
  return { inside: false, dark: false };
}

/**
 * A QR-looking picture for the school-project PromptPay demo.
 * It is not a real PromptPay code and cannot be scanned to pay.
 */
export function MockQr({ seed, size = 200 }: { seed: string; size?: number }) {
  const random = seeded(seed);
  const cell = size / SIZE;
  return (
    <View
      accessible
      accessibilityLabel="QR พร้อมเพย์ (จำลอง)"
      style={[styles.frame, { width: size + 24, height: size + 24 }]}
    >
      {Array.from({ length: SIZE }, (_, row) => (
        <View key={row} style={styles.row}>
          {Array.from({ length: SIZE }, (_, col) => {
            const finder = inFinder(row, col);
            const dark = finder.inside ? finder.dark : random() < 0.48;
            return (
              <View
                key={col}
                style={{
                  width: cell,
                  height: cell,
                  backgroundColor: dark ? colors.ink : colors.paper,
                }}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    padding: 12,
    backgroundColor: colors.paper,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
  },
  row: { flexDirection: "row" },
});
