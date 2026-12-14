import { useDemo } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function ProviderJobsScreen({ navigation, route }: any) {
  const { jobs, updateJob } = useDemo();
  const list = [
    ...providerRequests,
    { id: "initial", service: "Tap leak repair", customer: "Alex Fernando", preferred: "Today, 5:00 PM" },
  ];
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Job management" subtitle="Track accepted and active jobs" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        {list
          .filter((r) => jobs[r.id] && jobs[r.id] !== "Rejected")
          .map((r) => (
            <Card key={r.id} style={{ marginBottom: 12 }}>
              <Text style={typography.h3}>{r.service}</Text>
              <Badge label={jobs[r.id]} tone={jobs[r.id] === "Completed" ? "success" : "warning"} />
              <Text style={typography.body}>
                {r.customer} · {r.preferred}
              </Text>
              {jobs[r.id] === "Accepted" && (
                <Button
                  title="Start travel"
                  onPress={() => updateJob(r.id, "On the way")}
                  style={{ marginTop: 14 }}
                />
              )}
              {jobs[r.id] === "On the way" && (
                <Button
                  title="Mark completed"
                  onPress={() => updateJob(r.id, "Completed")}
                  style={{ marginTop: 10 }}
                />
              )}
            </Card>
          ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
