import { useDemo } from "../../data/session";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, Input, EmptyState, ScreenHeader, SectionTitle } from "../../components/ui";
import { providers, bookings, providerRequests } from "../../data/mockData";
import { colors, typography } from "../../theme";

export default function MessagesScreen({ navigation, route }: any) {
  const { messages, setMessages } = useDemo();
  const [draft, setDraft] = React.useState("");
  const id = route.params?.id;
  const person = providers.find((p) => p.id === id);
  function send() {
    setMessages((prev) => ({ ...prev, [id]: [...(prev[id] || []), draft.trim()] }));
    setDraft("");
  }
  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader title="Messages" subtitle="Chat with your service professionals" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        {person ? (
          <Card>
            <Text style={typography.h3}>{person.name}</Text>
            <Text style={typography.small}>Demo chat. Messages stay on this device until reload.</Text>
            {(messages[id] || []).map((m, i) => (
              <Text key={i} style={typography.body}>
                {m}
              </Text>
            ))}
            <Input label="Message" value={draft} onChangeText={setDraft} />
            <Button title="Send" disabled={!draft.trim()} onPress={send} />
            <Button
              title="All conversations"
              variant="ghost"
              onPress={() => {
                setDraft("");
                navigation.setParams({ id: null });
              }}
            />
          </Card>
        ) : (
          providers.map((p) => (
            <Button
              key={p.id}
              title={p.name}
              variant="secondary"
              onPress={() => navigation.setParams({ id: p.id })}
              style={{ marginBottom: 12 }}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background } });
