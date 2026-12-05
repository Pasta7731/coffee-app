import { Button, SectionTitle } from "@/components/ui";
import { useAuth } from "@/context/auth-context";
import { colors } from "@/theme/colors";
import { shared } from "@/theme/styles";
import { router } from "expo-router";
import { ScrollView, StyleSheet, Switch, Text, View } from "react-native";

export default function AccountScreen() {
  const { user, role, setRole } = useAuth();
  const isOwner = role === "owner";

  return (
    <View style={shared.screen}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
      >
        <View style={[shared.card, styles.profile]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>☺</Text>
          </View>
          <View style={styles.profileBody}>
            <Text style={styles.name}>{user?.displayName ?? "ผู้เยี่ยมชม"}</Text>
            <Text style={shared.muted}>
              {isOwner ? "เจ้าของร้าน" : "ลูกค้า"}
            </Text>
          </View>
        </View>
        <Text style={styles.note}>
          การเข้าสู่ระบบและประวัติการสั่งซื้อจะมาในเวอร์ชันถัดไป
        </Text>

        {isOwner && (
          <>
            <SectionTitle title="สำหรับเจ้าของร้าน" />
            <Button
              label="แดชบอร์ดร้าน"
              onPress={() => router.push("/owner")}
            />
          </>
        )}

        {__DEV__ && (
          <>
            <SectionTitle title="สำหรับนักพัฒนา" />
            <View style={[shared.card, styles.devCard]}>
              <View style={styles.devText}>
                <Text style={styles.devTitle}>
                  โหมดทดสอบ: สลับเป็นเจ้าของร้าน
                </Text>
                <Text style={styles.devHint}>
                  ใช้ทดสอบเท่านั้น จะถูกแทนที่ด้วยระบบเข้าสู่ระบบจริง
                </Text>
              </View>
              <Switch
                accessibilityLabel="โหมดทดสอบ: สลับเป็นเจ้าของร้าน"
                value={isOwner}
                onValueChange={(on) => setRole(on ? "owner" : "customer")}
                trackColor={{ true: colors.primary, false: colors.line }}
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
  avatarText: { fontSize: 28, color: colors.primary },
  profileBody: { flex: 1, gap: 3 },
  name: { color: colors.ink, fontSize: 19, fontWeight: "800" },
  note: { color: colors.muted, marginTop: 12, lineHeight: 20 },
  devCard: {
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderStyle: "dashed",
    borderColor: colors.milkTea,
  },
  devText: { flex: 1, gap: 4 },
  devTitle: { color: colors.ink, fontWeight: "800" },
  devHint: { color: colors.muted, fontSize: 13 },
});
