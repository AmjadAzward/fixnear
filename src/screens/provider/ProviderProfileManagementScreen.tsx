import { useSession } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderProfileManagementScreen({ navigation, route }: any) {
  const { profile, resetSession, run } = useSession();
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Provider profile" subtitle="Manage your public professional profile" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <Card>
          <Text style={[typography.h3, { color: colors.text }]}>{profile.name}</Text>
          <Text style={[typography.small, { color: colors.textSecondary, marginTop: 6 }]}>
            {[profile.category, profile.years && profile.years + " years", profile.description]
              .filter(Boolean)
              .join(" · ")}
          </Text>
          <Button
            title="Edit profile"
            variant="secondary"
            onPress={() => navigation.navigate("ProviderRegistration")}
            style={{ marginTop: 14 }}
          />
        </Card>
        <Button
          title="Switch to customer"
          onPress={() => run("role", { role: "customer" })}
          style={{ marginTop: 12 }}
        />
        <Button title="Log out" variant="danger" onPress={resetSession} style={{ marginTop: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
