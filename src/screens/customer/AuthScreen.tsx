import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Input, ScreenHeader } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function AuthScreen({ navigation }: any) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const submit = () => {
    if (!/^0?7[0-9]{8}$/.test(phone.replace(/ /g, ""))) {
      setError("Enter a valid Sri Lankan mobile number.");
      return;
    }
    navigation.navigate("LocationSetup");
  };
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader
        title="Welcome to FixNear"
        subtitle="Demo only. Use sample details or continue with Google to preview."
        onBack={() => (navigation.canGoBack() ? navigation.goBack() : navigation.replace("Onboarding"))}
      />
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <View style={s.phoneRow}>
          <View style={s.country}>
            <Text style={typography.body}>🇱🇰 +94</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Input
              label="Mobile number"
              placeholder="77 123 4567"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(v: string) => {
                setPhone(v);
                setError("");
              }}
              error={error}
            />
          </View>
        </View>
        <Button title="Continue" icon="arrow-forward" onPress={submit} />
        <View style={s.divider}>
          <View style={s.line} />
          <Text style={[typography.label, { color: colors.textSecondary }]}>or continue with</Text>
          <View style={s.line} />
        </View>
        <Button
          title="Continue with Google"
          variant="secondary"
          icon="logo-google"
          onPress={() => navigation.navigate("LocationSetup")}
        />
        <Text style={[typography.small, { color: colors.textSecondary, textAlign: "center", marginTop: 24 }]}>
          By continuing, you agree to FixNear’s Terms and Privacy Policy.
        </Text>
        <Button
          title="I’m a service professional"
          variant="ghost"
          onPress={() => navigation.navigate("ProviderRegistration")}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },
  phoneRow: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  country: {
    minHeight: 52,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
  },
  divider: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 24 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
});
