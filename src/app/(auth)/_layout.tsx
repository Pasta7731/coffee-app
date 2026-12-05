import { stackScreenOptions } from "@/theme/navigation";
import { Stack } from "expo-router/stack";

export default function AuthLayout() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="login" options={{ title: "เข้าสู่ระบบ" }} />
      <Stack.Screen name="register" options={{ title: "สมัครสมาชิก" }} />
    </Stack>
  );
}
