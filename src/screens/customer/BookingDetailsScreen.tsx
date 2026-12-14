import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, Input, ScreenHeader } from "../../components/ui";
import { colors, typography } from "../../theme";

const steps = ["Service", "Problem", "Photos", "Location", "Date", "Time", "Review"];

export default function BookingDetailsScreen({ navigation, route }: any) {
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState("");
  const provider = route.params?.provider;
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Book service" subtitle={"Step " + (step + 1) + " of " + steps.length + " · " + steps[step]} onBack={() => (step === 0 ? navigation.goBack() : setStep(step - 1))} />
      <View style={s.progress}>{steps.map((_, i) => <View key={i} style={[s.bar, i <= step && { backgroundColor: colors.blue }]} />)}</View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Card><Text style={[typography.h3, { color: colors.text }]}>{provider?.name ?? "Select a professional"}</Text><Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>{provider?.specialty}</Text></Card>
        <View style={{ height: 16 }} />
        {step === 0 && <Card><Text style={[typography.body, { color: colors.textSecondary }]}>Choose the service you need.</Text></Card>}
        {step === 1 && <Input label="Describe the problem" placeholder="Example: Kitchen tap is leaking." multiline numberOfLines={4} value={problem} onChangeText={setProblem} />}
        {step === 2 && <Card><Text style={[typography.body, { color: colors.textSecondary }]}>Upload up to 5 photos to help the professional prepare.</Text></Card>}
        {step === 3 && <Card><Text style={[typography.body, { color: colors.textSecondary }]}>Choose a saved address or select a map location.</Text></Card>}
        {step === 4 && <Card><Text style={[typography.body, { color: colors.textSecondary }]}>Select an available date.</Text></Card>}
        {step === 5 && <Card><Text style={[typography.body, { color: colors.textSecondary }]}>Select an available time slot.</Text></Card>}
        {step === 6 && <Card><Text style={[typography.h3, { color: colors.text }]}>Review booking</Text><Text style={[typography.small, { color: colors.textSecondary, marginTop: 8 }]}>{problem || "No problem description added."}</Text><Text style={[typography.body, { color: colors.blue, marginTop: 12 }]}>Quotation required</Text></Card>}
      </ScrollView>
      <View style={s.sticky}><Button title={step === steps.length - 1 ? "Confirm booking" : "Continue"} onPress={() => (step === steps.length - 1 ? navigation.replace("BookingConfirmation") : setStep(step + 1))} /></View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  progress: { flexDirection: "row", gap: 6, paddingHorizontal: 20, paddingBottom: 12 },
  bar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: colors.border },
  sticky: { padding: 20, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border },
});
