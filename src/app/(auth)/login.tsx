import { goBackOrHome } from "@/lib/navigation";
import { Button, TextField } from "@/components/ui";
import { useAuth } from "@/context/auth-context";
import { firebaseErrorMessage } from "@/lib/auth-errors";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await login(email.trim(), password);
      goBackOrHome();
    } catch (loginError) {
      setError(firebaseErrorMessage(loginError));
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView
      style={shared.screen}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.content}
    >
      <TextField
        label="อีเมล"
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <TextField
        label="รหัสผ่าน"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoComplete="current-password"
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button
        label={busy ? "กำลังเข้าสู่ระบบ…" : "เข้าสู่ระบบ"}
        disabled={busy || !email.trim() || !password}
        onPress={submit}
      />
      <Text style={styles.switch}>
        ยังไม่มีบัญชี?{" "}
        <Text style={styles.link} onPress={() => router.replace("/register")}>
          สมัครสมาชิก
        </Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  error: { color: colors.error, fontWeight: "700", marginBottom: 14 },
  switch: { color: colors.muted, textAlign: "center", marginTop: 20 },
  link: { color: colors.primaryDark, fontWeight: "800" },
});
