import { stackScreenOptions } from "@/theme/navigation";
import { Stack } from "expo-router/stack";

export default function CustomerLayout() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="item/[id]" options={{ title: "ปรับแก้วของคุณ" }} />
      <Stack.Screen name="cart" options={{ title: "ตะกร้าของคุณ" }} />
      <Stack.Screen name="checkout" options={{ title: "ยืนยันคำสั่งซื้อ" }} />
      <Stack.Screen
        name="confirmation"
        options={{ headerShown: false, gestureEnabled: false }}
      />
    </Stack>
  );
}
