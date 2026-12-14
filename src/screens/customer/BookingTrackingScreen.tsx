import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function BookingTrackingScreen({ navigation, route }: any) {
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Track booking" subtitle="FX-10284 · Plumbing repair" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <Card>
          <Text style={[typography.h3, { color: colors.text }]}>Nuwan Perera</Text>
          <Badge label="On the way" tone="warning" style={{ marginTop: 8 }} />
          <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
            <Button title="Call" variant="secondary" icon="call" style={{ flex: 1 }} />
            <Button title="Chat" variant="secondary" icon="chatbubble" style={{ flex: 1 }} />
          </View>
        </Card>
        <View style={{ height: 16 }} />
        <Card>
          {["Booking requested","Provider accepted","Provider on the way","Provider arrived","Service in progress","Service completed"].map((label, i) => (
            <Text key={label} style={[typography.body, { color: i < 3 ? colors.text : colors.textSecondary, marginBottom: 14 }]}>{i < 3 ? "●" : "○"}  {label}</Text>
          ))}
        </Card>
        <Button title="Cancel booking" variant="danger" onPress={() => navigation.goBack()} style={{ marginTop: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
