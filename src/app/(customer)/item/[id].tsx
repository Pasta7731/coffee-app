import { ChoiceGroup } from "@/components/ChoiceGroup";
import { ItemImage } from "@/components/ItemImage";
import { Button, SectionTitle } from "@/components/ui";
import { useCart } from "@/context/cart-context";
import { useMenu } from "@/context/menu-context";
import { defaultSelections } from "@/data/options";
import { formatBaht } from "@/lib/format";
import { unitPrice } from "@/lib/price";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { OptionSelections } from "@/types";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";

export default function ItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { findItem, loading } = useMenu();
  const item = findItem(id);
  const { addItem } = useCart();
  // Only the groups the customer changed; the rest use each group's default.
  const [picked, setPicked] = useState<OptionSelections>({});

  if (!item) {
    return (
      <View style={[shared.screen, styles.missing]}>
        {loading ? (
          <ActivityIndicator color={colors.primary} />
        ) : (
          <>
            <Text style={styles.missingTitle}>ไม่พบเมนูนี้</Text>
            <Button
              label="กลับไปที่เมนู"
              onPress={() => router.replace("/menu")}
            />
          </>
        )}
      </View>
    );
  }

  const selections = { ...defaultSelections(item), ...picked };
  const available = item.available;
  const price = unitPrice(item, selections);

  const submit = () => {
    if (!available) return;
    addItem(item, selections);
    router.push("/cart");
  };

  // Adding to the cart is allowed even when the shop is closed;
  // only the final checkout is blocked.
  const buttonLabel = available
    ? `เพิ่มลงตะกร้า · ${formatBaht(price)}`
    : "เมนูนี้หมดชั่วคราว";

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
      >
        <ItemImage item={item} radius={26} style={styles.hero} />
        <Text style={styles.name}>{item.thaiName}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={[shared.price, styles.price]}>{formatBaht(price)}</Text>

        {!available && (
          <View style={styles.unavailable}>
            <Text style={styles.unavailableText}>
              เมนูนี้หมดชั่วคราว ลองเลือกเมนูอื่นก่อนนะ
            </Text>
          </View>
        )}

        {available &&
          item.optionGroups.map((group) => (
            <View key={group.key}>
              <SectionTitle title={group.label} />
              <ChoiceGroup
                choices={group.choices}
                value={selections[group.key] ?? null}
                onChange={(value) =>
                  setPicked((current) => ({ ...current, [group.key]: value }))
                }
              />
            </View>
          ))}

        <View style={styles.footer}>
          <Button disabled={!available} label={buttonLabel} onPress={submit} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 30 },
  hero: { width: "100%", aspectRatio: 4 / 3 },
  name: { fontSize: 27, color: colors.ink, fontWeight: "900", marginTop: 20 },
  description: { color: colors.muted, fontSize: 15, lineHeight: 21, marginTop: 5 },
  price: { fontSize: 19, marginTop: 10 },
  unavailable: {
    marginTop: 18,
    padding: 14,
    borderRadius: 14,
    backgroundColor: colors.closed,
  },
  unavailableText: { color: colors.ink, fontWeight: "700" },
  footer: { marginTop: 32 },
  missing: { justifyContent: "center", padding: 28, gap: 16 },
  missingTitle: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
  },
});
