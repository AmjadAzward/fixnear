import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, Input, ScreenHeader } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function LocationSetupScreen({ navigation }: any) {
  const [query, setQuery] = useState("");
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Find professionals near you" subtitle="FixNear uses your location to show nearby experts and availability." onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={s.content}>
        <View style={s.mapPlaceholder}><Text style={{ fontSize: 48 }}>📍</Text><Text style={[typography.h3, { color: colors.navy, marginTop: 12 }]}>Choose your service area</Text><Text style={[typography.small, { color: colors.textSecondary, marginTop: 6, textAlign: "center" }]}>Drag the pin or search for your city or area.</Text></View>
        <Input label="Search city or area" placeholder="Try Colombo 07, Nugegoda or Dehiwala" value={query} onChangeText={setQuery} />
        <Button title="Use current location" icon="location" onPress={() => navigation.replace("CustomerTabs")} />
        <Button title="Confirm selected location" variant="secondary" onPress={() => navigation.replace("CustomerTabs")} style={{ marginTop: 12 }} />
        <Card style={{ marginTop: 24 }}><Text style={[typography.h3, { color: colors.text }]}>Saved addresses</Text><Text style={[typography.small, { color: colors.textSecondary, marginTop: 6 }]}>Home · 24 Galle Road, Colombo 03</Text><Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>Work · World Trade Center, Colombo 01</Text></Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background }, content: { padding: 20 }, mapPlaceholder: { height: 220, borderRadius: 20, backgroundColor: colors.blueSoft, alignItems: "center", justifyContent: "center", marginBottom: 24 } });
