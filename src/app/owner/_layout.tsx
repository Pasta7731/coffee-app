import { stackScreenOptions } from "@/theme/navigation";
import { Stack } from "expo-router/stack";

/** Owner area. Only reachable when role is "owner" (see the root layout guard). */
export default function OwnerLayout() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: "จัดการร้าน" }} />
    </Stack>
  );
}
