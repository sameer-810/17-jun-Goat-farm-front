import React, { useState } from "react";
import {
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Mail,
  Lock,
  UserRound,
  Phone,
  PawPrint,
  KeyRound,
} from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { useRegister } from "@modules/auth/hooks/useAuth";
import { palette, radius } from "@shared/designSystem";
import {
  Text,
  VStack,
  HStack,
  Button,
  TextField,
  Card,
  useBottomPadding,
} from "@shared/ui";

type Props = {
  navigation: { navigate: (s: string) => void; goBack: () => void };
};
type ApiErr = { response?: { data?: { error?: { message?: string } } } };

/** "new": start your own farm (you become its owner). "join": use a code. */
type Mode = "new" | "join";

export default function RegisterScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<Mode>("new");
  const [farmName, setFarmName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const mut = useRegister();
  const bottomPadding = useBottomPadding(40);

  const farmNameMissing = mode === "new" && farmName.trim().length < 2;
  const joinCodeMissing = mode === "join" && joinCode.trim().length < 4;

  const submit = () => {
    const missing = !firstName || !email || !password;
    if (missing || farmNameMissing || joinCodeMissing) {
      setShowErrors(true);
      return;
    }
    mut.mutate({
      firstName: firstName.trim(),
      lastName: lastName.trim() || undefined,
      email: email.trim(),
      phone: phone.trim() || undefined,
      password,
      ...(mode === "new"
        ? { farmName: farmName.trim() }
        : { joinCode: joinCode.trim().toUpperCase() }),
    });
  };

  const errMsg =
    (mut.error as ApiErr)?.response?.data?.error?.message ||
    "Could not create account. Please try again.";

  return (
    <View style={{ flex: 1, backgroundColor: palette.surface.secondary }}>
      <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              paddingHorizontal: 20,
              paddingTop: 32,
              paddingBottom: bottomPadding,
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <VStack gap={4} style={{ paddingHorizontal: 4 }}>
              <Text variant="overline" tone="tertiary">
                {t("common.appName")}
              </Text>
              <Text variant="h1" tone="primary">
                {t("auth.register")}
              </Text>
              <Text variant="body-sm" tone="tertiary">
                {t("auth.registerSubtitle")}
              </Text>
            </VStack>

            {mut.isError && (
              <View style={styles.error}>
                <Text variant="body-sm" tone="danger">
                  {errMsg}
                </Text>
              </View>
            )}

            {/* Start a new farm, or join an existing one with its code */}
            <HStack gap={12} style={{ marginTop: 24 }}>
              <ModeOption
                selected={mode === "new"}
                onPress={() => setMode("new")}
                icon={
                  <PawPrint
                    size={20}
                    color={
                      mode === "new" ? palette.text.accent : palette.text.tertiary
                    }
                    strokeWidth={1.8}
                  />
                }
                title={t("auth.startFarm")}
                hint={t("auth.startFarmHint")}
              />
              <ModeOption
                selected={mode === "join"}
                onPress={() => setMode("join")}
                icon={
                  <KeyRound
                    size={20}
                    color={
                      mode === "join"
                        ? palette.text.accent
                        : palette.text.tertiary
                    }
                    strokeWidth={1.8}
                  />
                }
                title={t("auth.joinFarm")}
                hint={t("auth.joinFarmHint")}
              />
            </HStack>

            <Card elevation="raised" style={{ marginTop: 16 }}>
              <VStack gap={16}>
                {mode === "new" ? (
                  <TextField
                    label={t("auth.farmName")}
                    leading={
                      <PawPrint
                        size={18}
                        color={palette.text.tertiary}
                        strokeWidth={1.6}
                      />
                    }
                    placeholder={t("auth.farmNamePlaceholder")}
                    value={farmName}
                    onChangeText={setFarmName}
                    error={
                      showErrors && farmNameMissing
                        ? t("auth.farmNameRequired")
                        : undefined
                    }
                  />
                ) : (
                  <TextField
                    label={t("auth.joinCode")}
                    leading={
                      <KeyRound
                        size={18}
                        color={palette.text.tertiary}
                        strokeWidth={1.6}
                      />
                    }
                    placeholder="7KD4QX"
                    autoCapitalize="characters"
                    autoCorrect={false}
                    maxLength={12}
                    value={joinCode}
                    onChangeText={setJoinCode}
                    hint={t("auth.joinCodeHint")}
                    error={
                      showErrors && joinCodeMissing
                        ? t("auth.joinCodeRequired")
                        : undefined
                    }
                  />
                )}
                <TextField
                  label={t("auth.firstName")}
                  leading={
                    <UserRound
                      size={18}
                      color={palette.text.tertiary}
                      strokeWidth={1.6}
                    />
                  }
                  placeholder="Ramesh"
                  value={firstName}
                  onChangeText={setFirstName}
                />
                <TextField
                  label={t("auth.lastName")}
                  placeholder="Kumar"
                  value={lastName}
                  onChangeText={setLastName}
                />
                <TextField
                  label={t("auth.email")}
                  leading={
                    <Mail
                      size={18}
                      color={palette.text.tertiary}
                      strokeWidth={1.6}
                    />
                  }
                  placeholder="you@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
                <TextField
                  label={t("auth.phone")}
                  leading={
                    <Phone
                      size={18}
                      color={palette.text.tertiary}
                      strokeWidth={1.6}
                    />
                  }
                  placeholder="+91..."
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
                <TextField
                  label={t("auth.password")}
                  leading={
                    <Lock
                      size={18}
                      color={palette.text.tertiary}
                      strokeWidth={1.6}
                    />
                  }
                  placeholder="At least 6 characters"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </VStack>
            </Card>

            <View style={{ marginTop: 24 }}>
              <Button
                label={t("auth.createAccount")}
                onPress={submit}
                loading={mut.isPending}
                size="lg"
              />
            </View>

            <HStack
              justify="center"
              align="center"
              gap={4}
              style={{ marginTop: 24 }}
            >
              <Text variant="body-sm" tone="tertiary">
                {t("auth.haveAccount")}
              </Text>
              <Pressable
                onPress={() => navigation.navigate("Login")}
                hitSlop={8}
              >
                <Text variant="label" tone="accent">
                  {t("auth.signIn")}
                </Text>
              </Pressable>
            </HStack>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

function ModeOption({
  selected,
  onPress,
  icon,
  title,
  hint,
}: {
  selected: boolean;
  onPress: () => void;
  icon: React.ReactNode;
  title: string;
  hint: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.mode, selected && styles.modeSelected]}
    >
      <VStack gap={6}>
        {icon}
        <Text variant="label-lg" tone={selected ? "primary" : "secondary"}>
          {title}
        </Text>
        <Text variant="caption" tone="tertiary">
          {hint}
        </Text>
      </VStack>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  mode: {
    flex: 1,
    padding: 14,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: palette.border.default,
    backgroundColor: palette.surface.primary,
  },
  modeSelected: {
    borderColor: palette.border.focus,
    backgroundColor: palette.amber[50],
  },
  error: {
    marginTop: 20,
    padding: 16,
    borderRadius: radius.md,
    backgroundColor: palette.danger.bg,
    borderWidth: 1,
    borderColor: palette.danger.border,
  },
});
