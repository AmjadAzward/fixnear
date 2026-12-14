import { SessionProvider, useSession } from "./src/data/session";
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from "@expo-google-fonts/plus-jakarta-sans";
import { View, ActivityIndicator } from "react-native";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RootNavigator from "./src/navigation/RootNavigator";
import { navigation } from "./src/theme";

function Routes() {
  const { user } = useSession();
  const [loaded, error] = useFonts({
    Jakarta: PlusJakartaSans_400Regular,
    JakartaSemi: PlusJakartaSans_600SemiBold,
    JakartaBold: PlusJakartaSans_700Bold,
    JakartaExtra: PlusJakartaSans_800ExtraBold,
  });
  if (!loaded && !error) return <ActivityIndicator style={{ flex: 1 }} />;
  return (
    <View style={{ flex: 1, width: "100%", maxWidth: user ? 1024 : undefined, alignSelf: "center" }}>
      <NavigationContainer key={user ? user.id + user.role : "guest"} theme={navigation}>
        <RootNavigator />
      </NavigationContainer>
    </View>
  );
}
export default function App() {
  return (
    <SafeAreaProvider style={{ backgroundColor: "#e7efec" }}>
      <StatusBar style="dark" />
      <SessionProvider>
        <Routes />
      </SessionProvider>
    </SafeAreaProvider>
  );
}
