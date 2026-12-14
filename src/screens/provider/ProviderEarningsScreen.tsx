import { useSession } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderEarningsScreen({ navigation, route }: any) {
  const { completed, earnings } = useSession();
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Earnings" subtitle="Completed job value. Payments are handled separately." />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={typography.h1}>LKR {earnings.toLocaleString()}</Text>
        {completed.map((b) => (
          <Card key={b.id}>
            <Text>
              {b.service} · {b.date} · LKR {b.price.toLocaleString()}
            </Text>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
