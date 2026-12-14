import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function ProviderJobsScreen({ navigation, route }: any) {
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Job management" subtitle="Track accepted and active jobs"  />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <Card>
          <Text style={[typography.h3, { color: colors.text }]}>Tap leak repair</Text>
          <Badge label="Active" tone="warning" style={{ marginTop: 8 }} />
          <Text style={[typography.small, { color: colors.textSecondary, marginTop: 8 }]}>Alex Fernando · Today, 5:00 PM</Text>
          <Button title="Start travel" style={{ marginTop: 14 }} />
          <Button title="Mark completed" variant="secondary" style={{ marginTop: 10 }} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
