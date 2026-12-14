import { useDemo } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function BookingTrackingScreen({ navigation, route }: any) {
  const { bookings, setBookings } = useDemo();
  const b = bookings.find((item) => item.id === route.params.id)!;
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader
        title="Track booking"
        subtitle={b.id + " · " + b.service}
        onBack={() => navigation.popTo("CustomerTabs", { screen: "Bookings" })}
      />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <Card>
          <Text style={[typography.h3, { color: colors.text }]}>{b.provider.name}</Text>
          <Badge label={b.status} tone="info" style={{ marginTop: 8 }} />
          <Text style={typography.body}>
            {[b.date, b.address, b.problem, "LKR " + b.price.toLocaleString()].filter(Boolean).join("\n")}
          </Text>
          <Button
            title="Chat"
            variant="secondary"
            onPress={() =>
              navigation.popTo("CustomerTabs", { screen: "Messages", params: { id: b.provider.id } })
            }
            style={{ marginTop: 16 }}
          />
        </Card>
        {["Upcoming", "Requested"].includes(b.status) && (
          <Button
            title="Cancel booking"
            variant="danger"
            onPress={() =>
              setBookings((prev) =>
                prev.map((item) => (item.id === b.id ? { ...item, status: "Cancelled" } : item)),
              )
            }
            style={{ marginTop: 20 }}
          />
        )}
        <Button
          title="My bookings"
          onPress={() => navigation.popTo("CustomerTabs", { screen: "Bookings" })}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
