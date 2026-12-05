import React from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  Share,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import {
  Mail,
  Phone,
  ShieldCheck,
  Languages,
  LogOut,
  ScrollText,
  ChevronRight,
  Trash2,
  Upload,
  RefreshCcw,
} from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@shared/store/useAuthStore";
import { useLogout } from "@modules/auth/hooks/useAuth";
import { changeLanguage } from "@modules/localization/i18n";
import { useMyFarm, useNewJoinCode } from "@modules/farm/hooks/useFarm";
import { palette, radius, glass } from "@shared/designSystem";
import {
  Text,
  VStack,
  HStack,
  Card,
  StatusChip,
  GradientHero,
  Button,
} from "@shared/ui";

export default function ProfileScreen() {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<any>();
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const { data: farm } = useMyFarm();
  const newCode = useNewJoinCode();
  if (!user) return null;

  const shareCode = () => {
    if (!farm?.joinCode) return;
    Share.share({
      message: t("profile.shareMessage", {
        farm: farm.name,
        code: farm.joinCode,
      }),
    }).catch(() => {});
  };

  const confirmNewCode = () =>
    Alert.alert(t("profile.newCodeTitle"), t("profile.newCodeBody"), [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("profile.newCode"), onPress: () => newCode.mutate() },
    ]);

  const isStaff = user.role === "owner" || user.role === "manager";

  const toggleLang = () => changeLanguage(i18n.language === "en" ? "hi" : "en");

  return (
    <View style={{ flex: 1, backgroundColor: palette.surface.secondary }}>
      <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
        <ScrollView
          contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          <VStack gap={3} style={{ marginBottom: 16 }}>
            <Text variant="overline" tone="tertiary">
              Account
            </Text>
            <Text variant="h1" tone="primary">
              Profile
            </Text>
            <Text variant="body-sm" tone="tertiary">
              Manage your account and preferences
            </Text>
          </VStack>

          {/* Identity hero */}
          <GradientHero variant="forest">
            <HStack gap={16} align="center">
              <View style={[styles.avatar, glass.light]}>
                <Text variant="display-sm" tone="inverse">
                  {user.firstName.charAt(0).toUpperCase()}
                </Text>
              </View>
              <VStack gap={6} flex={1}>
                <Text variant="h2" tone="inverse">
                  {user.fullName || user.firstName}
                </Text>
                <View style={{ alignSelf: "flex-start" }}>
                  <StatusChip label={t(`roles.${user.role}`)} tone="success" />
                </View>
              </VStack>
            </HStack>
          </GradientHero>

          {/* The farm this account belongs to (+ join code for owner/manager) */}
          {farm && (
            <Card style={{ marginTop: 16 }} elevation="raised">
              <VStack gap={12}>
                <VStack gap={2}>
                  <Text variant="overline" tone="tertiary">
                    {t("profile.yourFarm")}
                  </Text>
                  <Text variant="h3" tone="primary">
                    {farm.name}
                  </Text>
                </VStack>
                {farm.joinCode ? (
                  <VStack gap={10}>
                    <VStack gap={2}>
                      <Text variant="label" tone="secondary">
                        {t("auth.joinCode")}
                      </Text>
                      <Text
                        variant="h2"
                        tone="accent"
                        style={{ letterSpacing: 3 }}
                      >
                        {farm.joinCode}
                      </Text>
                    </VStack>
                    <Text variant="body-sm" tone="tertiary">
                      {t("profile.joinCodeExplain")}
                    </Text>
                    <HStack gap={10}>
                      <View style={{ flex: 1 }}>
                        <Button
                          label={t("profile.shareCode")}
                          variant="secondary"
                          size="sm"
                          onPress={shareCode}
                          icon={
                            <Upload size={16} color={palette.ink[700]} />
                          }
                        />
                      </View>
                      {user.role === "owner" && (
                        <View style={{ flex: 1 }}>
                          <Button
                            label={t("profile.newCode")}
                            variant="ghost"
                            size="sm"
                            onPress={confirmNewCode}
                            loading={newCode.isPending}
                            icon={
                              <RefreshCcw size={16} color={palette.ink[700]} />
                            }
                          />
                        </View>
                      )}
                    </HStack>
                  </VStack>
                ) : null}
              </VStack>
            </Card>
          )}

          {/* Contact details */}
          <Card style={{ marginTop: 16 }} elevation="raised">
            <VStack gap={12}>
              <Row
                icon={<Mail size={16} color={palette.text.tertiary} />}
                label={user.email}
              />
              {user.phone ? (
                <Row
                  icon={<Phone size={16} color={palette.text.tertiary} />}
                  label={user.phone}
                />
              ) : null}
              <Row
                icon={<ShieldCheck size={16} color={palette.text.tertiary} />}
                label={
                  user.emailVerified ? "Email verified" : "Email not verified"
                }
              />
            </VStack>
          </Card>

          {/* Owner/Manager shortcuts */}
          {isStaff && (
            <Card style={{ marginTop: 16 }} elevation="raised" padded={false}>
              <MenuItem
                icon={<ScrollText size={18} color={palette.ink[700]} />}
                label="Activity log"
                onPress={() => navigation.navigate("ActivityLog")}
              />
            </Card>
          )}

          {/* Settings */}
          <Card style={{ marginTop: 16 }} elevation="raised" padded={false}>
            <MenuItem
              icon={<Languages size={18} color={palette.ink[700]} />}
              label={`Language: ${i18n.language === "hi" ? "हिन्दी" : "English"}`}
              onPress={toggleLang}
            />
            <MenuItem
              icon={<Trash2 size={18} color={palette.danger.text} />}
              label="Delete account"
              onPress={() => navigation.navigate("DeleteAccount")}
            />
          </Card>

          <Pressable onPress={() => logout.mutate()} style={styles.logout}>
            <LogOut size={18} color={palette.danger.text} strokeWidth={1.8} />
            <Text variant="label-lg" style={{ color: palette.danger.text }}>
              {t("common.logout")}
            </Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function Row({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <HStack gap={10} align="center">
      {icon}
      <Text variant="body-sm" tone="secondary">
        {label}
      </Text>
    </HStack>
  );
}

function MenuItem({
  icon,
  label,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.7 }]}
    >
      <HStack gap={12} align="center" flex={1}>
        {icon}
        <Text variant="label-lg" tone="primary">
          {label}
        </Text>
      </HStack>
      <ChevronRight size={18} color={palette.text.tertiary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  logout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 28,
    paddingVertical: 16,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: palette.danger.border,
    backgroundColor: palette.danger.bg,
  },
});
