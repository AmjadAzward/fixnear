import { useSession } from "../../data/session";
import React from "react";
import { Image, useWindowDimensions, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Badge, Button, Card, EmptyState, SectionTitle } from "../../components/ui";
import { categories } from "../../data/mockData";
import { colors, radius, typography } from "../../theme";

export default function HomeScreen({ navigation }: any) {
  const { width } = useWindowDimensions();
  const columns = width >= 850 ? 5 : width >= 560 ? 4 : width >= 380 ? 3 : 2;
  const tones = [
    ["#ddecff", "#2161a5"],
    ["#fff0d2", "#a85706"],
    ["#dff4fa", "#147388"],
    ["#e6e4ff", "#604bb0"],
    ["#fce4e0", "#b44937"],
    ["#f9ead8", "#8a5b22"],
    ["#e0f3eb", "#08725c"],
    ["#e2f3d6", "#437329"],
    ["#f9e7f0", "#ac446c"],
    ["#e6eaf6", "#485b91"],
  ];
  const { area, user, providers, run } = useSession();
  return (
    <SafeAreaView style={s.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <View style={s.top}>
          <View style={{ flex: 1, paddingRight: 8 }}>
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
          <Pressable
            accessibilityLabel="Open messages"
            style={s.bell}
            onPress={() => navigation.navigate("Messages")}
          >
            <Ionicons name="chatbubbles" size={22} color={colors.navy} />
          </Pressable>
        </View>
        <Pressable style={s.search} onPress={() => navigation.navigate("Explore", { query: "" })}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <Text style={[typography.body, { color: colors.textSecondary, marginLeft: 10, flex: 1 }]}>
            What service do you need?
          </Text>
          <Ionicons name="options" size={20} color={colors.blue} />
        </Pressable>
        <View style={[s.promo, { padding: width < 380 ? 16 : 24 }]}>
          <View style={{ flex: 1, zIndex: 1 }}>
            <Text style={{ fontFamily: "JakartaExtra", color: "#a0f0cb", letterSpacing: 1.6, fontSize: 10 }}>
              FIXNEAR
            </Text>
            <Text
              style={{
                fontFamily: "JakartaExtra",
                color: "white",
                letterSpacing: -0.7,
                fontSize: width < 370 ? 18 : width < 500 ? 20 : 30,
                marginVertical: 10,
              }}
            >
              Home services,{"\n"}close to you.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => navigation.navigate("Explore", { query: "" })}
              style={{ flexDirection: "row", gap: 6, alignItems: "center", minHeight: 42 }}
            >
              <Text style={{ ...typography.label, color: "#a0f0cb" }}>
                {width < 400 ? "Explore" : "Find a professional"}
              </Text>
              <Ionicons name="arrow-forward" size={15} color="#a0f0cb" />
            </Pressable>
          </View>
          <Image
            source={require("../../../assets/home.webp")}
            resizeMode="contain"
            style={{ width: "41%", maxWidth: 300, height: width < 500 ? 116 : 190 }}
          />
        </View>
        <Pressable onPress={() => navigation.navigate("Explore", { query: "" })}>
          <SectionTitle title="Services" action="See all" />
        </Pressable>
        <View style={s.categoryGrid}>
          {categories.map((c, i) => (
            <Pressable
              key={c.id}
              accessibilityRole="button"
              style={[s.category, { width: `${(100 - 1.7 * (columns - 1)) / columns - 0.05}%` }]}
              onPress={() => navigation.navigate("Explore", { query: c.name })}
            >
              <View style={{ backgroundColor: tones[i][0], borderRadius: 15, padding: 11 }}>
                <Ionicons name={c.icon as any} size={22} color={tones[i][1]} />
              </View>
              <Text style={[typography.small, { color: colors.text, marginTop: 8, textAlign: "center" }]}>
                {c.name}
              </Text>
            </Pressable>
          ))}
        </View>
        <SectionTitle title="Available professionals" />
        {!providers.length && (
          <Card>
            <EmptyState
              icon="people-outline"
              title="No listings yet"
              message="When professionals publish their services, you’ll find them here."
              action={
                <Button title="Refresh listings" icon="refresh" variant="ghost" onPress={() => run("read")} />
              }
            />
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
  promo: {
    backgroundColor: "#093f39",
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 26,
  },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", columnGap: "1.7%", rowGap: 10, marginBottom: 28 },
  category: {
    minHeight: 106,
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
