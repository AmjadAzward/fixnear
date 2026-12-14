import { useDemo } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function ProviderProfileManagementScreen({ navigation, route }: any) {
  const { profile, resetSession } = useDemo();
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
          title="Log out"
          variant="danger"
          onPress={() => {
            resetSession();
            navigation.getParent().reset({ index: 0, routes: [{ name: "Auth" }] });
          }}
          style={{ marginTop: 16 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
