import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../../components/ui";
import { colors, typography } from "../../theme";

const slides = [
  {
    title: "Find trusted professionals nearby.",
    body: "Discover reliable service experts around your location.",
  },
  {
    title: "Book services without the hassle.",
    body: "Compare professionals, check reviews and schedule appointments.",
  },
  {
    title: "Your home, in good hands.",
    body: "Track bookings and stay connected with your service provider.",
  },
];

export default function OnboardingScreen({ navigation }: any) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  return (
    <SafeAreaView style={s.safe}>
      <Pressable onPress={() => navigation.navigate("Auth")} style={s.skip}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>Skip</Text>
      </Pressable>
      <View style={s.hero}>
        <View style={s.heroCircle}>
          <Text style={{ fontSize: 64 }}>🛠️</Text>
        </View>
      </View>
      <View style={s.content}>
        <Text style={[typography.display, { color: colors.navy }]}>{slide.title}</Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 12 }]}>{slide.body}</Text>
        <View style={s.dots}>
          {slides.map((_, i) => (
            <View key={i} style={[s.dot, i === index && { width: 24, backgroundColor: colors.blue }]} />
          ))}
        </View>
        <Button
          title={index === slides.length - 1 ? "Get Started" : "Next"}
          onPress={() => (index === slides.length - 1 ? navigation.navigate("Auth") : setIndex(index + 1))}
        />
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  skip: { alignSelf: "flex-end", padding: 20 },
  hero: { flex: 1, alignItems: "center", justifyContent: "center" },
  heroCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.blueSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  content: { padding: 24, paddingBottom: 32 },
  dots: { flexDirection: "row", gap: 8, marginVertical: 28 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
});
