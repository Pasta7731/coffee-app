import { Button, SectionTitle } from "@/components/ui";
import { useAuth } from "@/context/auth-context";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function AccountScreen() {
  const { user, profile, role, logout } = useAuth();
  const [busy, setBusy] = useState(false);
  const isMember = !!user && !user.isGuest;

  const signOut = async () => {
    setBusy(true);
    try {
      await logout();
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
      >
        <View style={[shared.card, styles.profile]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(profile?.displayName ?? "?").slice(0, 1)}
            </Text>
          </View>
          <View style={styles.profileBody}>
            <Text style={styles.name}>
              {isMember ? (profile?.displayName ?? "สมาชิก") : "ผู้เยี่ยมชม"}
            </Text>
            {isMember ? (
              <>
                {profile?.phone ? (
                  <Text style={shared.muted}>{profile.phone}</Text>
                ) : null}
                <Text style={shared.muted}>{user?.email}</Text>
              </>
            ) : (
              <Text style={shared.muted}>ยังไม่ได้เข้าสู่ระบบ</Text>
            )}
          </View>
        </View>

        {isMember ? (
          <>
            {role === "owner" && (
              <>
                <SectionTitle title="สำหรับเจ้าของร้าน" />
                <Button
                  label="แดชบอร์ดร้าน"
                  onPress={() => router.push("/owner")}
                />
              </>
            )}
            <View style={styles.actions}>
              <Button
                variant="secondary"
                label="ออกจากระบบ"
                disabled={busy}
                onPress={signOut}
              />
            </View>
          </>
        ) : (
          <>
            <Text style={styles.note}>
              สมัครสมาชิกเพื่อไม่ต้องกรอกชื่อและเบอร์โทรทุกครั้งที่สั่ง
            </Text>
            <View style={styles.actions}>
              <Button
                label="สมัครสมาชิก"
                onPress={() => router.push("/register")}
              />
              <Button
                variant="secondary"
                label="เข้าสู่ระบบ"
                onPress={() => router.push("/login")}
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  profile: { padding: 18, flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 24, fontWeight: "800", color: colors.primaryDark },
  profileBody: { flex: 1, gap: 3 },
  name: { color: colors.ink, fontSize: 19, fontWeight: "800" },
  note: { color: colors.muted, marginTop: 16, lineHeight: 20 },
  actions: { marginTop: 20, gap: 10 },
});
