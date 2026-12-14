import { useSession } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderJobsScreen({ navigation, route }: any) {
  const { jobs, updateJob, providerRequests: list } = useSession();
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Job management" subtitle="Track accepted and active jobs" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        {!list.some((r) => jobs[r.id] && jobs[r.id] !== "Rejected") && (
          <Card>
            <EmptyState
              icon="briefcase-outline"
              title="No accepted jobs yet"
              message="Accept a request to start managing your visits here."
            />
          </Card>
        )}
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
