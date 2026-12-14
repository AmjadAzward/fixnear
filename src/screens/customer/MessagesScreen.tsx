import React, { useState } from "react";
import { Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, EmptyState, Input, ScreenHeader } from "../../components/ui";
import { useSession } from "../../data/session";
import { colors, typography } from "../../theme";
export default function MessagesScreen({ route, navigation }: any) {
  const { user, run, busy } = useSession();
  const [draft, setDraft] = useState("");
  const threads = user!.bookings.filter((b) =>
    user!.role === "provider" ? b.provider.id === user!.id : b.owner === user!.id,
  );
  const thread = threads.find((b) => b.id === route.params?.id);
  const partner = (b: (typeof threads)[number]) => (b.owner === user!.id ? b.provider.name : b.customer);
  async function send() {
    if (await run("message", { id: thread?.id, text: draft })) setDraft("");
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader title="Messages" subtitle="Conversations by booking" />
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Button title="Refresh messages" variant="ghost" onPress={() => run("read")} />
        {!threads.length && (
          <Card>
            <EmptyState
              icon="chatbubbles-outline"
              title="No conversations yet"
              message="Each booking opens a chat between the customer and the provider."
            />
          </Card>
        )}
        {thread ? (
          <Card>
            <Text style={typography.h3}>
              {partner(thread)} · {thread.service}
            </Text>
            {thread.messages.map((m, i) => (
              <Text
                key={i}
                style={{
                  ...typography.body,
                  marginVertical: 6,
                  padding: 12,
                  borderRadius: 14,
                  maxWidth: "85%",
                  alignSelf: m.sender === user!.id ? "flex-end" : "flex-start",
                  backgroundColor: m.sender === user!.id ? colors.blueSoft : colors.background,
                  color: colors.navy,
                }}
              >
                {m.sender === user!.id ? "You" : partner(thread)} · {m.text}
              </Text>
            ))}
            <Input
              label="Message"
              placeholder="Write a message"
              value={draft}
              onChangeText={setDraft}
              maxLength={1000}
            />
            <Button title="Send" disabled={!draft.trim()} loading={busy} onPress={send} />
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
          threads.map((b) => (
            <Button
              key={b.id}
              title={partner(b) + " · " + b.service + " · " + b.date}
              variant="secondary"
              style={{ marginBottom: 10 }}
              onPress={() => navigation.setParams({ id: b.id })}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
