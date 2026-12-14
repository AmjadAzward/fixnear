import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function BookingConfirmationScreen({ navigation, route }: any) {
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Booking confirmed" subtitle="Your request has been sent"  />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <Card>
          <Text style={[typography.h3, { color: colors.text }]}>Booking reference</Text>
          <Text style={[typography.h2, { color: colors.blue, marginTop: 4 }]}>FX-10284</Text>
          <Text style={[typography.small, { color: colors.textSecondary, marginTop: 10 }]}>Status: Awaiting provider acceptance</Text>
        </Card>
        <Button title="View booking" onPress={() => navigation.navigate("BookingTracking")} style={{ marginTop: 20 }} />
        <Button title="Return home" variant="secondary" onPress={() => navigation.navigate("CustomerTabs")} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
