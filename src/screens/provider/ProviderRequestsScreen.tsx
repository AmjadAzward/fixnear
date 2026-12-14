import { useSession } from "../../data/session";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, EmptyState, ScreenHeader } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderRequestsScreen({ navigation }: any) {
  const { jobs, updateJob, providerRequests, run } = useSession();
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Incoming requests" subtitle="Review and respond to customer requests" />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Button title="Refresh requests" variant="ghost" onPress={() => run("read")} />
        {!providerRequests.length && (
          <Card>
            <EmptyState
              icon="notifications-outline"
              title="No requests yet"
              message="Keep availability on so customers can find your listing."
            />
          </Card>
        )}
        {providerRequests.map((r) => (
          <Card key={r.id} style={{ marginBottom: 12 }}>
            <Text style={[typography.h3, { color: colors.text }]}>{r.service}</Text>
            <Badge
              label={r.quotationRequired ? "Quotation required" : "Fixed price"}
              tone={r.quotationRequired ? "warning" : "info"}
              style={{ marginTop: 8 }}
            />
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 8 }]}>
              {r.customer} · {r.location}
            </Text>
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>
              {r.preferred}
            </Text>
            <Text style={[typography.body, { color: colors.text, marginTop: 10 }]}>{r.description}</Text>
            {jobs[r.id] === "Rejected" ? (
              <Badge label="Rejected" tone="error" />
            ) : jobs[r.id] ? (
              <Button
                title="View in jobs"
                variant="secondary"
                onPress={() => navigation.navigate("Jobs")}
                style={{ marginTop: 14 }}
              />
            ) : (
              <View style={{ flexDirection: "row", gap: 10, marginTop: 14 }}>
                <Button title="Accept" onPress={() => updateJob(r.id, "Accepted")} style={{ flex: 1 }} />
                <Button
                  title="Reject"
                  onPress={() => updateJob(r.id, "Rejected")}
                  variant="danger"
                  style={{ flex: 1 }}
                />
              </View>
            )}
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
