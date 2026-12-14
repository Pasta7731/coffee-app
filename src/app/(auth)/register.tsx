import { goBackOrHome } from "@/lib/navigation";
import { Button, TextField } from "@/components/ui";
import { useAuth } from "@/context/auth-context";
import { firebaseErrorMessage } from "@/lib/auth-errors";
import { isValidPhone, normalizePhone, phoneError } from "@/lib/validate";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function RegisterScreen() {
  const { register } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const phoneOk = isValidPhone(phone);
  const passwordOk = password.length >= 6;
  const canSubmit =
    !busy && !!displayName.trim() && phoneOk && !!email.trim() && passwordOk;

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await register({
        displayName: displayName.trim(),
        phone: normalizePhone(phone),
        email: email.trim(),
        password,
      });
      goBackOrHome();
    } catch (registerError) {
      setError(firebaseErrorMessage(registerError));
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
        label="ชื่อ (ใช้เรียกตอนรับเครื่องดื่ม)"
        value={displayName}
        onChangeText={setDisplayName}
        placeholder="เช่น มายด์"
        autoComplete="name"
      />
      <TextField
        label="เบอร์โทร"
        value={phone}
        onChangeText={setPhone}
        placeholder="08x-xxx-xxxx"
        keyboardType="phone-pad"
        maxLength={12}
        autoComplete="tel"
        error={phone.trim() && !phoneOk ? phoneError : null}
      />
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
        label="รหัสผ่าน (อย่างน้อย 6 ตัวอักษร)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoComplete="new-password"
        error={password && !passwordOk ? "รหัสผ่านสั้นเกินไป" : null}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button
        label={busy ? "กำลังสมัคร…" : "สมัครสมาชิก"}
        disabled={!canSubmit}
        onPress={submit}
      />
      <Text style={styles.switch}>
        มีบัญชีแล้ว?{" "}
        <Text style={styles.link} onPress={() => router.replace("/login")}>
          เข้าสู่ระบบ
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
