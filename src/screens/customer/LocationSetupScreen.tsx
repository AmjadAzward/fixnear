import { useSession } from "../../data/session";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, Input, ScreenHeader } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function LocationSetupScreen({ navigation, route }: any) {
  const { area, run } = useSession();
  const [query, setQuery] = useState(area);
  async function confirm() {
    if (!(await run("area", { area: query }))) return;
    if (route.params?.editing) navigation.goBack();
    else navigation.replace("CustomerTabs");
  }
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader
        title="Find professionals near you"
        subtitle="Choose a default area. This area is public if you list services."
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={s.content}>
        <View style={s.mapPlaceholder}>
          <Text style={{ fontSize: 48 }}>📍</Text>
          <Text style={[typography.h3, { color: colors.navy, marginTop: 12 }]}>Choose your service area</Text>
          <Text
            style={[typography.small, { color: colors.textSecondary, marginTop: 6, textAlign: "center" }]}
          >
            Enter an area or use the sample location.
          </Text>
        </View>
        <Input
          label="City or area"
          placeholder="Try Colombo 07, Nugegoda or Dehiwala"
          value={query}
          onChangeText={setQuery}
        />
        <Button title="Use sample location" icon="location" onPress={() => setQuery("Colombo 07")} />
        <Button
          title="Confirm selected location"
          variant="secondary"
          onPress={confirm}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },
  mapPlaceholder: {
    height: 220,
    borderRadius: 20,
    backgroundColor: colors.blueSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
});
