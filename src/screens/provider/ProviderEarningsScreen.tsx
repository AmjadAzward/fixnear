import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function ProviderEarningsScreen({ navigation, route }: any) {
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Earnings" subtitle="Track your completed work and payouts"  />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <Card><Text style={[typography.label, { color: colors.textSecondary }]}>Total earnings</Text><Text style={[typography.display, { color: colors.navy, marginTop: 4 }]}>LKR 48,250</Text><Text style={[typography.small, { color: colors.textSecondary, marginTop: 8 }]}>This week LKR 12,400 · 18 completed jobs</Text></Card>
        <View style={{ height: 20 }} />
        <SectionTitle title="Recent transactions" />
        {["Tap leak repair · LKR 2,500", "Light fitting installation · LKR 4,000"].map((t) => <Card key={t} style={{ marginBottom: 10 }}><Text style={[typography.body, { color: colors.text }]}>{t}</Text></Card>)}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
