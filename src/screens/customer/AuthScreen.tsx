import React, { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Button, Input } from "../../components/ui";
import { useSession } from "../../data/session";
import { colors, typography } from "../../theme";

function Welcome({ wide, width }: { wide: boolean; width: number }) {
  const tiny = width < 370;
  return (
    <View
      style={[
        s.hero,
        wide
          ? {
              width: "49%",
              padding: 44,
              borderBottomRightRadius: 0,
              minHeight: 670,
              justifyContent: "space-between",
            }
          : { height: tiny ? 168 : 194, padding: 22 },
      ]}
    >
      <View
        style={[
          s.orbit,
          {
            width: wide ? 550 : 255,
            height: wide ? 550 : 255,
            right: wide ? -82 : -50,
            bottom: wide ? -160 : -72,
          },
        ]}
      />
      <View
        style={[
          s.orbit,
          {
            width: wide ? 680 : 320,
            height: wide ? 680 : 320,
            right: wide ? -147 : -82,
            bottom: wide ? -225 : -105,
          },
        ]}
      />
      <View style={s.brand}>
        <View style={s.logo}>
          <Ionicons name="home" size={21} color="#083F38" />
        </View>
        <Text style={{ fontFamily: "JakartaExtra", color: "white", fontSize: 24, letterSpacing: -1 }}>
          Fix<Text style={{ color: "#a0f0cb" }}>Near</Text>
        </Text>
      </View>
      <View style={{ marginTop: wide ? 30 : 20, zIndex: 1 }}>
        <Text
          style={{
            fontFamily: "JakartaExtra",
            fontSize: wide ? Math.min(50, width * 0.041) : tiny ? 20 : 24,
            letterSpacing: wide ? -1.9 : -0.8,
            lineHeight: wide ? 57 : 31,
            color: "white",
          }}
        >
          Home services,{"\n"}
          <Text style={{ color: "#a0f0cb" }}>close to you.</Text>
        </Text>
        {wide && (
          <Text
            style={[
              typography.body,
              { color: "#d4eae4", marginTop: 16, maxWidth: 334, lineHeight: 25, fontSize: 16 },
            ]}
          >
            Find local professionals, book a visit and keep track of every job in one place.
          </Text>
        )}
      </View>
      <View
        style={
          wide
            ? { width: "112%", alignSelf: "center", aspectRatio: 1.5, marginTop: 28 }
            : {
                position: "absolute",
                width: width < 390 ? "44%" : "47%",
                maxWidth: 250,
                aspectRatio: 1.5,
                bottom: 12,
                right: 4,
              }
        }
      >
        <Image
          source={require("../../../assets/home.webp")}
          resizeMode="contain"
          style={{ height: "100%", width: "100%" }}
        />
      </View>
    </View>
  );
}
export default function AuthScreen() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  const { run, busy, setError } = useSession();
  const [signup, setSignup] = useState(false);
  const [name, setName] = useState("");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [help, setHelp] = useState(false);
  function submit() {
    run(signup ? "signup" : "login", { name, login, password });
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: wide ? "#edf3ef" : "#fff" }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: wide ? "center" : "flex-start",
            padding: wide ? 32 : 0,
          }}
        >
          <View style={[s.shell, wide && s.wide]}>
            <Welcome wide={wide} width={width} />
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                paddingHorizontal: wide ? Math.min(width * 0.052, 76) : width < 370 ? 18 : 26,
                paddingVertical: wide ? 46 : 28,
                maxWidth: 620,
                width: "100%",
                alignSelf: "center",
              }}
            >
              <Text style={s.kicker}>{signup ? "GET STARTED" : "ACCOUNT ACCESS"}</Text>
              <Text
                style={[
                  typography.display,
                  {
                    fontSize: wide ? 34 : 28,
                    lineHeight: wide ? 46 : 37,
                    letterSpacing: -1.2,
                    color: colors.text,
                  },
                ]}
              >
                {signup ? "Create your account" : "Welcome back"}
              </Text>
              <Text
                style={[typography.body, { color: colors.textSecondary, marginTop: 7, marginBottom: 26 }]}
              >
                {signup ? "One account to book or offer services." : "Sign in to manage your bookings."}
              </Text>
              {signup && (
                <Input
                  icon="person-outline"
                  label="Full name"
                  placeholder="Your name"
                  value={name}
                  onChangeText={setName}
                  maxLength={60}
                />
              )}
              <Input
                icon="person-circle-outline"
                label="Username or mobile number"
                placeholder="Username or 077 123 4567"
                value={login}
                onChangeText={setLogin}
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect={false}
              />
              <Input
                icon="lock-closed-outline"
                label="Password"
                placeholder="At least 10 characters"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!visible}
                autoComplete={signup ? "new-password" : "current-password"}
                maxLength={128}
                onSubmitEditing={submit}
                trailing={
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={visible ? "Hide password" : "Show password"}
                    onPress={() => setVisible(!visible)}
                    hitSlop={10}
                  >
                    <Ionicons
                      name={visible ? "eye-off-outline" : "eye-outline"}
                      size={21}
                      color={colors.textSecondary}
                    />
                  </Pressable>
                }
              />
              {signup && (
                <Text style={[typography.small, { color: colors.textSecondary, marginBottom: 18 }]}>
                  Use a Sri Lankan mobile number or a username starting with a letter (4–30 letters, digits or
                  underscores). Keep your password safe. Recovery is unavailable.
                </Text>
              )}
              <Button
                title={signup ? "Create account" : "Sign in"}
                loading={busy}
                onPress={submit}
                style={{ marginTop: 4 }}
              />
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  flexWrap: "wrap",
                  marginVertical: 16,
                }}
              >
                <Text style={[typography.body, { color: colors.textSecondary }]}>
                  {signup ? "Already registered?" : "New to FixNear?"}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  disabled={busy}
                  onPress={() => {
                    setSignup(!signup);
                    setError("");
                    setPassword("");
                    setVisible(false);
                  }}
                  style={{ padding: 9 }}
                >
                  <Text style={[typography.button, { color: colors.blue }]}>
                    {signup ? "Sign in" : "Create account"}
                  </Text>
                </Pressable>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: help }}
                onPress={() => setHelp(!help)}
                style={s.help}
              >
                <Ionicons name="briefcase-outline" size={18} color={colors.blue} />
                <Text style={[typography.label, { flex: 1, color: colors.navy }]}>
                  Want to offer your services?
                </Text>
                <Ionicons name={help ? "chevron-up" : "chevron-down"} size={16} color={colors.blue} />
              </Pressable>
              {help && (
                <Text style={[typography.small, { color: colors.textSecondary, marginTop: 12 }]}>
                  Sign in or create an account, then open Profile and choose Become a service provider to
                  publish your listing.
                </Text>
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  shell: { backgroundColor: "#fff", width: "100%", alignSelf: "center" },
  wide: {
    flexDirection: "row",
    maxWidth: 1140,
    borderRadius: 30,
    overflow: "hidden",
    boxShadow: "0 22px 70px rgba(22,65,54,0.12)",
  },
  hero: {
    backgroundColor: "#093f39",
    overflow: "hidden",
    borderBottomRightRadius: 26,
    borderBottomLeftRadius: 26,
  },
  orbit: {
    position: "absolute",
    borderRadius: 500,
    borderColor: "#ffffff19",
    borderWidth: 1,
    backgroundColor: "#ffffff06",
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 9 },
  logo: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: "#a0f0cb",
    alignItems: "center",
    justifyContent: "center",
  },
  kicker: {
    fontSize: 11,
    fontFamily: "JakartaExtra",
    letterSpacing: 1.8,
    color: colors.blue,
    marginBottom: 9,
  },
  help: {
    backgroundColor: "#f0f7f4",
    borderRadius: 13,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
});
