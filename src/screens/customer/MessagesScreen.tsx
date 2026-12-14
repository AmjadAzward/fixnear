import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function MessagesScreen({ navigation, route }: any) {
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Messages" subtitle="Chat with your service professionals"  />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        {providers.map((p) => (
          <Card key={p.id} style={{ marginBottom: 12 }}>
            <Text style={[typography.h3, { color: colors.text }]}>{p.name}</Text>
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>Thanks, I can arrive around 5 PM.</Text>
          </Card>
        ))}
        <EmptyState icon="chatbubbles" title="Need to ask something?" message="Message a professional from their profile or booking page." />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
