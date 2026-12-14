import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Input, ScreenHeader } from "../../components/ui";
import { useSession } from "../../data/session";
import { colors, typography } from "../../theme";
export default function AuthScreen({ navigation }: any) {
  const { run, busy, setError } = useSession();
  const [signup, setSignup] = useState(false);
  const [name, setName] = useState("");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  function submit() {
    run(signup ? "signup" : "login", { name, login, password });
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader
        title={signup ? "Create your account" : "Sign in to FixNear"}
        subtitle="One account for customers and service professionals"
      />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 22, width: "100%", maxWidth: 520, alignSelf: "center" }}
      >
        {signup && (
          <Input
            label="Full name"
            placeholder="Your name"
            value={name}
            onChangeText={setName}
            maxLength={60}
          />
        )}
        <Input
          label="Username or Sri Lankan mobile number"
          placeholder="Username or 077 123 4567"
          value={login}
          onChangeText={setLogin}
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Input
          label="Password"
          placeholder="At least 10 characters"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!visible}
          autoComplete={signup ? "new-password" : "current-password"}
          maxLength={128}
          onSubmitEditing={submit}
        />
        <Text
          onPress={() => setVisible(!visible)}
          style={{ ...typography.body, color: colors.blue, marginBottom: 18 }}
        >
          {visible ? "Hide password" : "Show password"}
        </Text>
        {signup && (
          <Text style={{ ...typography.small, marginBottom: 16 }}>
            Choose a username with 4–30 letters, digits or underscores starting with a letter, or use a mobile
            number. No SMS is sent. Save your password as recovery is unavailable.
          </Text>
        )}
        <Button title={signup ? "Create account" : "Sign in"} loading={busy} onPress={submit} />
        <Button
          title={signup ? "Already registered? Sign in" : "Create account"}
          variant="secondary"
          disabled={busy}
          onPress={() => {
            setSignup(!signup);
            setError("");
            setPassword("");
            setVisible(false);
          }}
          style={{ marginTop: 12 }}
        />
        <Text style={{ ...typography.small, color: colors.textSecondary, marginTop: 22 }}>
          Offering services? Sign in, then open Profile and choose Become a service provider.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
