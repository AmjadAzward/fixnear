import { DemoSession } from "./src/data/session";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RootNavigator from "./src/navigation/RootNavigator";
import { navigation } from "./src/theme";

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navigation}>
        <StatusBar style="dark" />
        <DemoSession>
          <RootNavigator />
        </DemoSession>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
