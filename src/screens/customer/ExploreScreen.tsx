import { useSession } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, Input, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ExploreScreen({ navigation, route }: any) {
  const { providers, run } = useSession();
  const query = route.params?.query ?? "";
  const matches = providers.filter((p) =>
    [p.name, p.area, p.title, p.specialty, ...p.services.map((s) => s.name)]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Explore services" subtitle="Find and compare professionals near you" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <Input
          icon="search-outline"
          label="Search services or professionals"
          placeholder="Try plumbing"
          value={query}
          onChangeText={(query: string) => navigation.setParams({ query })}
        />
        {!providers.length ? (
          <Card>
            <EmptyState
              icon="search"
              title="No listings yet"
              message="Check again when more professionals have joined."
              action={
                <Button title="Refresh listings" variant="ghost" icon="refresh" onPress={() => run("read")} />
              }
            />
          </Card>
        ) : (
          !matches.length && (
            <Button
              title="No matches · Show all professionals"
              onPress={() => navigation.setParams({ query: "" })}
            />
          )
        )}
        {matches.map((item) => (
          <Card key={item.id} style={{ marginBottom: 12 }}>
            <Text style={[typography.h3, { color: colors.text }]}>{item.name}</Text>
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>
              {item.title} · {item.area}
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
              <Badge label={"LKR " + item.startingPrice} tone="warning" />
              <Badge
                label={item.availableToday ? "Available today" : "Unavailable today"}
                tone={item.availableToday ? "success" : "error"}
              />
            </View>
            <Button
              title="View profile"
              variant="secondary"
              onPress={() => navigation.navigate("ProviderProfile", { provider: item })}
              style={{ marginTop: 14 }}
            />
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
