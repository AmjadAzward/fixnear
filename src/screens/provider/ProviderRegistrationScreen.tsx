import { useSession } from "../../data/session";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, Input, ScreenHeader } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderRegistrationScreen({ navigation }: any) {
  const { profile, run, busy, area } = useSession();
  const [name, setName] = useState(profile.name);
  const [category, setCategory] = useState(profile.category);
  const [years, setYears] = useState(profile.years);
  const [description, setDescription] = useState(profile.description);
  const [price, setPrice] = useState(profile.price ? String(profile.price) : "");
  async function submit() {
    const result = await run("profile", { name, category, years, description, price });
    if (result && profile.price) navigation.goBack();
  }
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader
        title="Become a provider"
        subtitle="Create your professional FixNear profile"
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Input label="Full name" placeholder="Enter your full name" value={name} onChangeText={setName} />
        <Input
          label="Professional category"
          placeholder="Plumbing, Electrical, Cleaning..."
          value={category}
          onChangeText={setCategory}
        />
        <Input
          label="Years of experience"
          value={years}
          onChangeText={setYears}
          placeholder="e.g. 5"
          keyboardType="number-pad"
        />
        <Input
          label="Service description"
          value={description}
          onChangeText={setDescription}
          placeholder="Describe the services you offer"
          multiline
          numberOfLines={4}
        />
        <Input
          label="Price per booking in LKR"
          placeholder="2500"
          keyboardType="number-pad"
          value={price}
          onChangeText={setPrice}
        />
        <Card style={{ marginBottom: 20 }}>
          <Text style={[typography.h3, { color: colors.text }]}>Public listing</Text>
          <Text style={[typography.small, { color: colors.textSecondary, marginTop: 6 }]}>
            Your profile, service price and area ({area}) will appear in search. Turn off availability to hide
            your listing.
          </Text>
        </Card>
        <Button
          title={profile.price ? "Save changes" : "Publish profile"}
          loading={busy}
          disabled={!name.trim() || !category.trim()}
          onPress={submit}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
