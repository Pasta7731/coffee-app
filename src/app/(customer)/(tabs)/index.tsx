import { CartButton } from "@/components/CartButton";
import { ItemImage } from "@/components/ItemImage";
import { ShopStatusCard } from "@/components/ShopStatusCard";
import { SectionTitle } from "@/components/ui";
import { WeeklyHoursList } from "@/components/WeeklyHoursList";
import { useShop } from "@/context/shop-context";
import { menuItems } from "@/data/menu";
import { shopName } from "@/data/shop";
import { formatBaht } from "@/lib/format";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import type { MenuItem } from "@/types";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const openItem = (item: MenuItem) =>
  router.push({ pathname: "/item/[id]", params: { id: item.id } });

export default function HomeScreen() {
  const { isAvailable } = useShop();
  const insets = useSafeAreaInsets();
  // Unavailable items are hidden from the home screen.
  const visible = menuItems.filter((item) => isAvailable(item.id));
  const popular = visible.filter((item) => item.isPopular);
  const newItems = visible.filter((item) => item.isNew);

  return (
    <View style={shared.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 24 },
        ]}
      >
        <Text style={styles.brand}>{shopName}.</Text>
        <Text style={styles.tagline}>COFFEE & GOOD COMPANY</Text>
        <Text style={styles.hero}>วันดี ๆ เริ่มที่นี่</Text>
        <Text style={styles.heroSub}>กาแฟข้างบ้าน สั่งล่วงหน้าได้ง่าย ๆ</Text>

        <View style={styles.status}>
          <ShopStatusCard onPress={() => router.push("/menu")} />
        </View>

        {popular.length > 0 && (
          <>
            <SectionTitle
              title="เมนูยอดนิยม"
              action={
                <Pressable onPress={() => router.push("/menu")}>
                  <Text style={styles.link}>ดูทั้งหมด</Text>
                </Pressable>
              }
            />
            <View style={styles.popularRow}>
              {popular.map((item) => (
                <Pressable
                  key={item.id}
                  onPress={() => openItem(item)}
                  style={({ pressed }) => [
                    shared.card,
                    styles.popularCard,
                    pressed && styles.pressed,
                  ]}
                >
                  <ItemImage item={item} radius={0} style={styles.popularImage} />
                  <View style={styles.popularBody}>
                    <Text numberOfLines={1} style={styles.itemName}>
                      {item.thaiName}
                    </Text>
                    <Text style={shared.price}>{formatBaht(item.price)}</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </>
        )}

        {newItems.length > 0 && (
          <>
            <SectionTitle title="มาใหม่วันนี้" />
            {newItems.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => openItem(item)}
                style={({ pressed }) => [
                  shared.card,
                  styles.newCard,
                  pressed && styles.pressed,
                ]}
              >
                <ItemImage item={item} size={56} />
                <View style={styles.newBody}>
                  <Text style={styles.itemName}>{item.thaiName}</Text>
                  <Text numberOfLines={1} style={styles.newDescription}>
                    {item.description}
                  </Text>
                </View>
                <Text style={shared.price}>{formatBaht(item.price)}</Text>
              </Pressable>
            ))}
          </>
        )}

        <SectionTitle title="เวลาเปิด-ปิด" />
        <WeeklyHoursList />
      </ScrollView>
      <CartButton />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 24, paddingBottom: 100 },
  brand: {
    fontSize: 33,
    lineHeight: 39,
    color: colors.primary,
    fontWeight: "900",
    letterSpacing: -1.4,
  },
  tagline: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.1,
    marginTop: 5,
  },
  hero: {
    color: colors.ink,
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -1.4,
    marginTop: 30,
  },
  heroSub: { color: colors.muted, fontSize: 17, marginTop: 7 },
  status: { marginTop: 28 },
  link: { color: colors.primaryDark, fontWeight: "800" },
  popularRow: { flexDirection: "row", gap: 14 },
  popularCard: { flex: 1, borderRadius: 22, overflow: "hidden" },
  popularImage: { width: "100%", aspectRatio: 1 },
  popularBody: { padding: 13, gap: 5 },
  itemName: { color: colors.ink, fontSize: 16, fontWeight: "800" },
  newCard: {
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 10,
  },
  newBody: { flex: 1 },
  newDescription: { color: colors.muted, fontSize: 13, marginTop: 2 },
  pressed: { opacity: 0.75 },
});
