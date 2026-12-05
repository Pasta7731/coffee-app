import { ChoiceGroup } from "@/components/ChoiceGroup";
import { ItemImage } from "@/components/ItemImage";
import { Button, SectionTitle } from "@/components/ui";
import { useCart } from "@/context/cart-context";
import { useShop } from "@/context/shop-context";
import { findMenuItem } from "@/data/menu";
import {
  defaultDrinkOptions,
  sizeOptions,
  sweetnessOptions,
  toppingOptions,
} from "@/data/options";
import { formatBaht } from "@/lib/format";
import { unitPrice } from "@/lib/price";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { DrinkOptions } from "@/types";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = findMenuItem(id);
  const { addItem } = useCart();
  const { isAvailable } = useShop();
  const [options, setOptions] = useState<DrinkOptions>(defaultDrinkOptions);

  if (!item) {
    return (
      <View style={[shared.screen, styles.missing]}>
        <Text style={styles.missingTitle}>ไม่พบเมนูนี้</Text>
        <Button label="กลับไปที่เมนู" onPress={() => router.replace("/menu")} />
      </View>
    );
  }

  const available = isAvailable(item.id);
  const price = unitPrice(item, item.customizable ? options : undefined);
  const setOption = <K extends keyof DrinkOptions>(
    key: K,
    value: DrinkOptions[K],
  ) => setOptions((current) => ({ ...current, [key]: value }));

  const submit = () => {
    if (!available) return;
    addItem(item, item.customizable ? options : undefined);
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

        {item.customizable && available && (
          <>
            <SectionTitle title="ขนาดแก้ว" />
            <ChoiceGroup
              choices={sizeOptions}
              value={options.size}
              onChange={(value) => setOption("size", value)}
            />
            <SectionTitle title="ระดับความหวาน" />
            <ChoiceGroup
              choices={sweetnessOptions}
              value={options.sweetness}
              onChange={(value) => setOption("sweetness", value)}
            />
            <SectionTitle title="เพิ่มท็อปปิ้ง" />
            <ChoiceGroup
              choices={toppingOptions}
              value={options.topping}
              onChange={(value) => setOption("topping", value)}
            />
          </>
        )}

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
