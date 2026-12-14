import { useDemo } from "../../data/session";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, Input, ScreenHeader } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderRegistrationScreen({ navigation }: any) {
  const { profile, setProfile } = useDemo();
  const [name, setName] = useState(profile.name);
  const [category, setCategory] = useState(profile.category);
  const [years, setYears] = useState(profile.years);
  const [description, setDescription] = useState(profile.description);
  function submit() {
    setProfile({ name: name.trim(), category: category.trim(), years, description });
    if (navigation.getState().routes.some((r: any) => r.name === "ProviderTabs")) navigation.goBack();
    else navigation.replace("ProviderTabs");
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
          placeholder="Plumber, electrician, cleaner..."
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
        <Card style={{ marginBottom: 20 }}>
          <Text style={[typography.h3, { color: colors.text }]}>Demo profile</Text>
          <Text style={[typography.small, { color: colors.textSecondary, marginTop: 6 }]}>
            Use sample details only. No identity documents or review are required.
          </Text>
        </Card>
        <Button title="Submit for review" disabled={!name.trim() || !category.trim()} onPress={submit} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
