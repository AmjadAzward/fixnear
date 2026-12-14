import { useSession } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function BookingsScreen({ navigation, route }: any) {
  const { bookings, run } = useSession();
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="My bookings" subtitle="Manage your service requests" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <Button title="Refresh bookings" variant="ghost" onPress={() => run("read")} />
        {!bookings.length && (
          <Card>
            <EmptyState
              icon="calendar-outline"
              title="No bookings yet"
              message="Your upcoming visits and past jobs will appear here."
              action={
                <Button
                  title="Explore services"
                  variant="ghost"
                  onPress={() => navigation.navigate("Explore", { query: "" })}
                />
              }
            />
          </Card>
        )}
        {bookings.map((b) => (
          <Card key={b.id} style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={[typography.h3, { color: colors.text, flex: 1 }]}>{b.service}</Text>
              <Badge
                label={b.status}
                tone={b.status === "Completed" ? "success" : b.status === "In progress" ? "warning" : "info"}
              />
            </View>
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 6 }]}>
              {b.provider.name} · {b.date}
            </Text>
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>
              {b.id} · LKR {b.price.toLocaleString()}
            </Text>
            <Button
              title="View details"
              variant="secondary"
              onPress={() => navigation.navigate("BookingTracking", { id: b.id })}
              style={{ marginTop: 14 }}
            />
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
