import { useSession } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProfileScreen({ navigation, route }: any) {
  const { resetSession, user, run } = useSession();
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Profile" subtitle={user!.name + " · " + user!.login} />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <Button title="My bookings" onPress={() => navigation.navigate("Bookings")} />
        <Button
          title="Change service area"
          variant="secondary"
          onPress={() => navigation.navigate("LocationSetup", { editing: true })}
          style={{ marginTop: 12 }}
        />
        <Button
          title={user?.profile ? "Switch to provider" : "Become a service provider"}
          variant="secondary"
          onPress={() =>
            user?.profile ? run("role", { role: "provider" }) : navigation.navigate("ProviderRegistration")
          }
          style={{ marginTop: 8 }}
        />
        <Button title="Log out" onPress={resetSession} variant="danger" style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
