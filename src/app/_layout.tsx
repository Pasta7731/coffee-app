import { AuthProvider, useAuth } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import { MenuProvider } from "@/context/menu-context";
import { ShopProvider } from "@/context/shop-context";
import { colors } from "@/theme/colors";
import { Stack } from "expo-router/stack";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <AuthProvider>
      <ShopProvider>
        <MenuProvider>
          <CartProvider>
            <StatusBar style="dark" />
            <RootStack />
          </CartProvider>
        </MenuProvider>
      </ShopProvider>
    </AuthProvider>
  );
}

function RootStack() {
  // role comes from Firestore users/{uid}.role (set to "owner" in the console).
  const { role } = useAuth();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.cream },
      }}
    >
      <Stack.Screen name="(customer)" />
      <Stack.Screen name="(auth)" />
      <Stack.Protected guard={role === "owner"}>
        <Stack.Screen name="owner" />
      </Stack.Protected>
    </Stack>
  );
}
