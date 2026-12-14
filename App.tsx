import { SessionProvider, useSession } from "./src/data/session";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RootNavigator from "./src/navigation/RootNavigator";
import { navigation } from "./src/theme";

function Routes() {
  const { user } = useSession();
  return (
    <NavigationContainer key={user ? user.id + user.role : "guest"} theme={navigation}>
      <RootNavigator />
    </NavigationContainer>
  );
}
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SessionProvider>
        <Routes />
      </SessionProvider>
    </SafeAreaProvider>
  );
}
