import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, ScreenHeader, SectionTitle } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderProfileScreen({ navigation, route }: any) {
  const provider = route.params?.provider;
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader
        title={provider?.name ?? "Provider profile"}
        subtitle={provider?.title}
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        <Card>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {provider?.verified ? <Badge label="Verified professional" tone="teal" /> : null}
            <Badge label={provider?.area} tone="warning" />
          </View>
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: 14 }]}>
            {provider?.about}
          </Text>
          <Text style={[typography.small, { color: colors.textSecondary, marginTop: 10 }]}>
            {provider?.yearsExperience} years experience
          </Text>
        </Card>
        <View style={{ height: 20 }} />
        <SectionTitle title="Services" />
        {provider?.services?.map((service: any) => (
          <Card key={service.name} style={{ marginBottom: 10 }}>
            <Text style={[typography.h3, { color: colors.text }]}>{service.name}</Text>
            <Text>Price per booking</Text>
            <Text style={[typography.body, { color: colors.blue, marginTop: 6 }]}>
              From LKR {service.price.toLocaleString()}
            </Text>
          </Card>
        ))}
      </ScrollView>
      <View style={s.sticky}>
        <Button title="Book Now" onPress={() => navigation.navigate("BookingDetails", { provider })} />
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  sticky: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
