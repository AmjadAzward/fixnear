import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function ProfileScreen({ navigation, route }: any) {
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Profile" subtitle="Alex Fernando · +94 77 123 4567"  />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        {["My Bookings","Saved Professionals","Addresses","Payment Methods","Notifications","Language","Help and Support","Privacy Policy","Terms and Conditions"].map((label) => (
          <Card key={label} style={{ marginBottom: 10 }}><Text style={[typography.body, { color: colors.text }]}>{label}</Text></Card>
        ))}
        <Button title="Become a service provider" variant="secondary" onPress={() => navigation.navigate("ProviderRegistration")} style={{ marginTop: 8 }} />
        <Button title="Log out" variant="danger" style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
