import { useSession } from "../../data/session";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, Input, ScreenHeader } from "../../components/ui";
import { colors, typography } from "../../theme";

import { Provider } from "../../data/mockData";
const steps = ["Service", "Problem", "Location", "Date", "Time", "Review"];
const slots = ["9:00 AM", "1:00 PM", "4:30 PM"];

export default function BookingDetailsScreen({ navigation, route }: any) {
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState("");
  const provider: Provider = route.params.provider;
  const { area, run, busy } = useSession();
  const [address, setAddress] = useState(area);
  const [service, setService] = useState(provider.services[0]);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(slots[0]);
  const days = React.useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() + i + 1);
        return date.toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
        });
      }),
    [],
  );
  async function confirm() {
    const result = await run("book", {
      provider: provider.id,
      service: service.name,
      price: service.price,
      problem,
      address,
      date: days[day] + ", " + time,
    });
    if (result) navigation.replace("BookingConfirmation", { id: result.user.bookings[0].id });
  }
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader
        title="Book service"
        subtitle={"Step " + (step + 1) + " of " + steps.length + " · " + steps[step]}
        onBack={() => (step === 0 ? navigation.goBack() : setStep(step - 1))}
      />
      <View style={s.progress}>
        {steps.map((_, i) => (
          <View key={i} style={[s.bar, i <= step && { backgroundColor: colors.blue }]} />
        ))}
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Card>
          <Text style={[typography.h3, { color: colors.text }]}>
            {provider?.name ?? "Select a professional"}
          </Text>
          <Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>
            {provider?.specialty}
          </Text>
        </Card>
        <View style={{ height: 16 }} />
        {step === 0 &&
          provider.services.map((item) => (
            <Button
              key={item.name}
              title={item.name + " · LKR " + item.price.toLocaleString()}
              variant={item === service ? "primary" : "secondary"}
              onPress={() => setService(item)}
              style={{ marginBottom: 10 }}
            />
          ))}
        {step === 1 && (
          <Input
            label="Describe the problem (optional)"
            placeholder="What needs attention?"
            multiline
            value={problem}
            onChangeText={setProblem}
          />
        )}
        {step === 2 && <Input label="Service address" value={address} onChangeText={setAddress} />}
        {step === 3 &&
          days.map((d, i) => (
            <Button
              key={d}
              title={d}
              variant={i === day ? "primary" : "secondary"}
              onPress={() => setDay(i)}
              style={{ marginBottom: 10 }}
            />
          ))}
        {step === 4 &&
          slots.map((t) => (
            <Button
              key={t}
              title={t}
              variant={t === time ? "primary" : "secondary"}
              onPress={() => setTime(t)}
              style={{ marginBottom: 10 }}
            />
          ))}
        {step === 5 && (
          <Card>
            <Text style={typography.h3}>Review booking</Text>
            <Text style={typography.body}>
              {[
                service.name,
                address,
                days[day] + " · " + time,
                problem,
                "LKR " + service.price.toLocaleString(),
                "Your name, address and notes will be shared with the provider. Pay separately.",
              ]
                .filter(Boolean)
                .join("\n")}
            </Text>
          </Card>
        )}
      </ScrollView>
      <View style={s.sticky}>
        <Button
          title={step === steps.length - 1 ? "Confirm booking" : "Continue"}
          loading={busy}
          disabled={step === 2 && !address.trim()}
          onPress={() => (step === steps.length - 1 ? confirm() : setStep(step + 1))}
        />
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  progress: { flexDirection: "row", gap: 6, paddingHorizontal: 20, paddingBottom: 12 },
  bar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: colors.border },
  sticky: { padding: 20, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border },
});
