import { useSession } from "../data/session";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CustomerTabs from "./CustomerTabs";
import ProviderTabs from "./ProviderTabs";
import AuthScreen from "../screens/customer/AuthScreen";
import LocationSetupScreen from "../screens/customer/LocationSetupScreen";
import ProviderProfileScreen from "../screens/customer/ProviderProfileScreen";
import BookingDetailsScreen from "../screens/customer/BookingDetailsScreen";
import BookingConfirmationScreen from "../screens/customer/BookingConfirmationScreen";
import BookingTrackingScreen from "../screens/customer/BookingTrackingScreen";
import ProviderRegistrationScreen from "../screens/provider/ProviderRegistrationScreen";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { user } = useSession();
  if (!user)
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }} key="guest">
        <Stack.Screen name="Auth" component={AuthScreen} />
      </Stack.Navigator>
    );
  return (
    <Stack.Navigator
      key={user.id + user.role}
      initialRouteName={user.role === "provider" ? "ProviderTabs" : "CustomerTabs"}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="LocationSetup" component={LocationSetupScreen} />
      <Stack.Screen name="CustomerTabs" component={CustomerTabs} />
      <Stack.Screen name="ProviderProfile" component={ProviderProfileScreen} />
      <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
      <Stack.Screen name="BookingConfirmation" component={BookingConfirmationScreen} />
      <Stack.Screen name="BookingTracking" component={BookingTrackingScreen} />
      <Stack.Screen name="ProviderRegistration" component={ProviderRegistrationScreen} />
      <Stack.Screen name="ProviderTabs" component={ProviderTabs} />
    </Stack.Navigator>
  );
}
