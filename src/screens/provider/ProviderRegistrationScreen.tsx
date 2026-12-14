import React, { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, Input, ScreenHeader } from "../../components/ui";
import { colors, typography } from "../../theme";

export default function ProviderRegistrationScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Become a provider" subtitle="Create your professional FixNear profile" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Input label="Full name" placeholder="Enter your full name" value={name} onChangeText={setName} />
        <Input label="Professional category" placeholder="Plumber, electrician, cleaner..." value={category} onChangeText={setCategory} />
        <Input label="Years of experience" placeholder="e.g. 5" keyboardType="number-pad" />
        <Input label="Service description" placeholder="Describe the services you offer" multiline numberOfLines={4} />
        <Card style={{ marginBottom: 20 }}><Text style={[typography.h3, { color: colors.text }]}>Identity verification</Text><Text style={[typography.small, { color: colors.textSecondary, marginTop: 6 }]}>Upload NIC or passport. Your profile will be reviewed before becoming visible to customers.</Text></Card>
        <Button title="Submit for review" onPress={() => navigation.replace("ProviderTabs")} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
