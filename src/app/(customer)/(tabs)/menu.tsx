import { CartButton } from "@/components/CartButton";
import { MenuCard } from "@/components/MenuCard";
import { useShopStatusText } from "@/components/ShopStatusCard";
import { Chip } from "@/components/ui";
import { useShop } from "@/context/shop-context";
import { categoryLabels, menuItems } from "@/data/menu";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { MenuCategory } from "@/types";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

type CategoryFilter = MenuCategory | "all";

const filters: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "ทั้งหมด" },
  ...(Object.keys(categoryLabels) as MenuCategory[]).map((value) => ({
    value,
    label: categoryLabels[value],
  })),
];

export default function MenuScreen() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const { isOpen, isAvailable } = useShop();
  const status = useShopStatusText();
  const filtered =
    category === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {filters.map((filter) => (
            <Chip
              key={filter.value}
              label={filter.label}
              selected={category === filter.value}
              onPress={() => setCategory(filter.value)}
            />
          ))}
        </ScrollView>
        {!isOpen && (
          <View style={styles.closedBanner}>
            <Text style={styles.closedTitle}>{status.title}</Text>
            <Text style={styles.closedText}>
              {status.subtitle} · ยังดูเมนูสำหรับครั้งหน้าได้
            </Text>
          </View>
        )}
        <View style={styles.list}>
          {filtered.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              available={isAvailable(item.id)}
              shopOpen={isOpen}
            />
          ))}
        </View>
      </ScrollView>
      <CartButton />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 100 },
  filters: { gap: 8 },
  closedBanner: {
    marginTop: 18,
    padding: 14,
    borderRadius: 14,
    backgroundColor: colors.closed,
  },
  closedTitle: { color: colors.ink, fontWeight: "800" },
  closedText: { color: colors.muted, marginTop: 4 },
  list: { marginTop: 20, gap: 12 },
});
