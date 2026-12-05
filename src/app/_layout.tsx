import { AuthProvider, useAuth } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import { ShopProvider } from "@/context/shop-context";
import { colors } from "@/theme/colors";
import { Stack } from "expo-router/stack";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <AuthProvider>
      <ShopProvider>
        <CartProvider>
          <StatusBar style="dark" />
          <RootStack />
        </CartProvider>
      </ShopProvider>
    </AuthProvider>
  );
}

function RootStack() {
  const { role } = useAuth();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.cream },
      }}
    >
      <Stack.Screen name="(customer)" />
      <Stack.Protected guard={role === "owner"}>
        <Stack.Screen name="owner" />
      </Stack.Protected>
    </Stack>
  );
}
