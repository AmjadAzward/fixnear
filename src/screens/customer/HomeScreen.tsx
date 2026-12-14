import { useSession } from "../../data/session";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Button, Card, EmptyState, SectionTitle } from "../../components/ui";
import { categories } from "../../data/mockData";
import { colors, radius, typography } from "../../theme";

export default function HomeScreen({ navigation }: any) {
  const { area, user, providers, run } = useSession();
  return (
    <SafeAreaView style={s.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <View style={s.top}>
          <View>
            <Text style={[typography.h1, { color: colors.navy }]}>Welcome, {user?.name}</Text>
            <Pressable
              style={s.location}
              onPress={() => navigation.navigate("LocationSetup", { editing: true })}
            >
              <Ionicons name="location" size={16} color={colors.blue} />
              <Text style={[typography.small, { color: colors.textSecondary, marginLeft: 6 }]}>
                {area} · Change
              </Text>
            </Pressable>
          </View>
          <Pressable style={s.bell} onPress={() => navigation.navigate("Messages")}>
            <Ionicons name="chatbubbles" size={22} color={colors.navy} />
            <View style={s.dot} />
          </Pressable>
        </View>
        <Pressable style={s.search} onPress={() => navigation.navigate("Explore", { query: "" })}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <Text style={[typography.body, { color: colors.textSecondary, marginLeft: 10, flex: 1 }]}>
            What service do you need?
          </Text>
          <Ionicons name="options" size={20} color={colors.blue} />
        </Pressable>
        <Card style={s.promo}>
          <View style={{ flex: 1 }}>
            <Text style={[typography.h2, { color: colors.navy }]}>Home repairs made simple.</Text>
            <Text style={[typography.small, { color: colors.textSecondary, marginTop: 6 }]}>
              Compare local professionals and book in minutes.
            </Text>
            <Button
              title="Find a professional"
              onPress={() => navigation.navigate("Explore", { query: "" })}
              style={{ marginTop: 16, alignSelf: "flex-start" }}
            />
          </View>
          <Text style={{ fontSize: 46 }}>🏠</Text>
        </Card>
        <Pressable onPress={() => navigation.navigate("Explore", { query: "" })}>
          <SectionTitle title="Services" action="See all" />
        </Pressable>
        <View style={s.categoryGrid}>
          {categories.slice(0, 8).map((c) => (
            <Pressable
              key={c.id}
              accessibilityRole="button"
              style={s.category}
              onPress={() => navigation.navigate("Explore", { query: c.name })}
            >
              <Ionicons name={c.icon as any} size={22} color={colors.blue} />
              <Text style={[typography.small, { color: colors.text, marginTop: 8, textAlign: "center" }]}>
                {c.name}
              </Text>
            </Pressable>
          ))}
        </View>
        <SectionTitle title="Available professionals" />
        {!providers.length && (
          <Card>
            <Text>
              No professionals are listed yet. To offer a service, open Profile and choose Become a service
              provider.
            </Text>
            <Button title="Refresh listings" variant="ghost" onPress={() => run("read")} />
          </Card>
        )}
        {providers.map((p) => (
          <Card key={p.id} style={{ marginBottom: 12 }}>
            <View style={s.providerRow}>
              <View style={s.avatar}>
                <Text style={{ fontSize: 22 }}>{p.name[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <Text style={[typography.h3, { color: colors.text }]}>{p.name}</Text>
                  {p.verified && <Ionicons name="checkmark-circle" size={16} color={colors.teal} />}
                </View>
                <Text style={[typography.small, { color: colors.textSecondary }]}>
                  {p.specialty} · {p.area}
                </Text>
                <Text style={[typography.small, { color: colors.text, marginTop: 6 }]}>
                  From LKR {p.startingPrice.toLocaleString()}
                </Text>
              </View>
              <Button
                title="View"
                variant="secondary"
                onPress={() => navigation.navigate("ProviderProfile", { provider: p })}
              />
            </View>
          </Card>
        ))}
        <Button title="My bookings" variant="secondary" onPress={() => navigation.navigate("Bookings")} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 32 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 },
  location: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  bell: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    position: "absolute",
    top: 12,
    right: 13,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error,
  },
  search: {
    minHeight: 54,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  promo: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 26 },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 28 },
  category: {
    width: "23%",
    minHeight: 84,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
  },
  providerRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.blueSoft,
    alignItems: "center",
    justifyContent: "center",
  },
});
