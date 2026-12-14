import { colors } from "@/theme/colors";
import { Tabs } from "expo-router/tabs";
import { ColorValue, Text } from "react-native";

function TabIcon({ glyph, color }: { glyph: string; color: ColorValue }) {
  return <Text style={{ color, fontSize: 20 }}>{glyph}</Text>;
}

const tabIcon = (glyph: string) =>
  function Icon({ color }: { color: ColorValue }) {
    return <TabIcon glyph={glyph} color={color} />;
  };

export default function CustomerTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.paper,
          borderTopColor: colors.line,
        },
        tabBarLabelStyle: { fontWeight: "700" },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.cream },
        headerTitleStyle: { fontWeight: "700", color: colors.ink },
        sceneStyle: { backgroundColor: colors.cream },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "หน้าแรก",
          headerShown: false,
          tabBarIcon: tabIcon("⌂"),
        }}
      />
      <Tabs.Screen
        name="menu"
        options={{ title: "เมนู", tabBarIcon: tabIcon("☰") }}
      />
      <Tabs.Screen
        name="orders"
        options={{ title: "ออเดอร์", tabBarIcon: tabIcon("🧾") }}
      />
      <Tabs.Screen
        name="account"
        options={{ title: "บัญชี", tabBarIcon: tabIcon("☺") }}
      />
    </Tabs>
  );
}
