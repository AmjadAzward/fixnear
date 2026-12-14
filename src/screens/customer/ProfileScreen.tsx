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
      <ScreenHeader title="Profile" subtitle={user!.login} />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <View
          style={{
            backgroundColor: "#093f39",
            alignItems: "center",
            padding: 24,
            borderRadius: 22,
            marginBottom: 20,
          }}
        >
          <View
            style={{
              width: 68,
              height: 68,
              borderRadius: 34,
              backgroundColor: "#a0f0cb",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={[typography.h1, { color: colors.navy }]}>{user!.name[0].toUpperCase()}</Text>
          </View>
          <Text style={[typography.h2, { marginTop: 12, color: "white" }]}>{user!.name}</Text>
          <Text style={[typography.small, { color: "#a0f0cb", marginTop: 4 }]}>{user!.area}</Text>
        </View>
        <Button icon="calendar-outline" title="My bookings" onPress={() => navigation.navigate("Bookings")} />
        <Button
          icon="location-outline"
          title="Change service area"
          variant="secondary"
          onPress={() => navigation.navigate("LocationSetup", { editing: true })}
          style={{ marginTop: 12 }}
        />
        <Button
          icon="briefcase-outline"
          title={user?.profile ? "Switch to provider" : "Become a service provider"}
          variant="secondary"
          onPress={() =>
            user?.profile ? run("role", { role: "provider" }) : navigation.navigate("ProviderRegistration")
          }
          style={{ marginTop: 8 }}
        />
        <Button
          icon="log-out-outline"
          title="Log out"
          onPress={resetSession}
          variant="danger"
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
