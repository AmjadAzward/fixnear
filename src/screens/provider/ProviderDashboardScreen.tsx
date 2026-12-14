import { useSession } from "../../data/session";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useWindowDimensions, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, ScreenHeader, SectionTitle } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderDashboardScreen({ navigation }: any) {
  const { width } = useWindowDimensions();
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
        <Card
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
            gap: 12,
          }}
        >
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
        <SectionTitle title="Job overview" />
        <View style={s.stats}>
          {[
            ["Accepted", count("Accepted")],
            ["Pending", String(pending)],
            ["Travel", count("On the way")],
            ["Done", count("Completed")],
          ].map(([label, value], i) => (
            <Card key={label} style={{ ...s.stat, width: width < 530 ? "48.5%" : "22.75%" }}>
              <Ionicons
                name={
                  (["checkmark-circle-outline", "time-outline", "car-outline", "ribbon-outline"] as const)[i]
                }
                size={23}
                color={["#007462", "#ae6100", "#3563ab", "#6953ae"][i]}
              />
              <Text style={[typography.h2, { color: colors.navy }]}>{value}</Text>
              <Text style={[typography.small, { color: colors.textSecondary }]}>{label}</Text>
            </Card>
          ))}
        </View>
        <SectionTitle title="Earnings" />
        <Card style={{ backgroundColor: "#093f39", padding: 22, borderRadius: 22 }}>
          <Text style={[typography.display, { color: "white" }]}>LKR {earnings.toLocaleString()}</Text>
          <Text style={[typography.small, { color: "#a0f0cb", marginTop: 4 }]}>Value of completed jobs</Text>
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
  stats: { flexDirection: "row", columnGap: "3%", rowGap: 10, flexWrap: "wrap", marginBottom: 24 },
  stat: { gap: 4, padding: 16 },
});
