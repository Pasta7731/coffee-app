import { stackScreenOptions } from "@/theme/navigation";
import { Stack } from "expo-router/stack";

/** Owner area. Only reachable when role is "owner" (see the root layout guard). */
export default function OwnerLayout() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: "ออเดอร์วันนี้" }} />
      <Stack.Screen name="settings" options={{ title: "ตั้งค่าร้าน" }} />
    </Stack>
  );
}
