import { useSession } from "../../data/session";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, ScreenHeader, SectionTitle } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderDashboardScreen({ navigation }: any) {
  const { profile, pending, jobs, user, run, earnings } = useSession();
  const available = user?.available;
  const statuses = Object.values(jobs);
  const count = (status: string) => String(statuses.filter((s) => s === status).length);
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader
        title={"Welcome, " + profile.name.split(" ")[0]}
        subtitle={"Pending requests · " + pending}
      />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Card style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View style={{ flex: 1 }}>
            <Text style={[typography.h3, { color: colors.text }]}>Availability</Text>
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>
              {available ? "You are visible to customers" : "You are currently unavailable"}
            </Text>
          </View>
          <Pressable
            accessibilityRole="switch"
            accessibilityState={{ checked: available }}
            onPress={() => run("availability", { available: !available })}
            style={[s.toggle, { backgroundColor: available ? colors.teal : colors.border }]}
          >
            <View style={[s.knob, available && { alignSelf: "flex-end" }]} />
          </Pressable>
        </Card>
        <View style={s.stats}>
          {[
            ["Accepted", count("Accepted")],
            ["Pending", String(pending)],
            ["Travel", count("On the way")],
            ["Done", count("Completed")],
          ].map(([label, value]) => (
            <Card key={label} style={s.stat}>
              <Text style={[typography.h2, { color: colors.navy }]}>{value}</Text>
              <Text style={[typography.small, { color: colors.textSecondary }]}>{label}</Text>
            </Card>
          ))}
        </View>
        <SectionTitle title="Earnings" />
        <Card>
          <Text style={[typography.h2, { color: colors.navy }]}>LKR {earnings.toLocaleString()}</Text>
          <Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>
            Value of completed jobs
          </Text>
          <Button
            title="View earnings"
            variant="secondary"
            onPress={() => navigation.navigate("Earnings")}
            style={{ marginTop: 16 }}
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  toggle: { width: 58, height: 32, borderRadius: 16, padding: 3, justifyContent: "center" },
  knob: { width: 26, height: 26, borderRadius: 13, backgroundColor: "#fff" },
  stats: { flexDirection: "row", gap: 10, marginVertical: 20 },
  stat: { flex: 1, alignItems: "center", padding: 12 },
});
