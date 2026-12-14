import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CustomerTabs from "./CustomerTabs";
import ProviderTabs from "./ProviderTabs";
import OnboardingScreen from "../screens/customer/OnboardingScreen";
import AuthScreen from "../screens/customer/AuthScreen";
import LocationSetupScreen from "../screens/customer/LocationSetupScreen";
import ProviderProfileScreen from "../screens/customer/ProviderProfileScreen";
import BookingDetailsScreen from "../screens/customer/BookingDetailsScreen";
import BookingConfirmationScreen from "../screens/customer/BookingConfirmationScreen";
import BookingTrackingScreen from "../screens/customer/BookingTrackingScreen";
import ProviderRegistrationScreen from "../screens/provider/ProviderRegistrationScreen";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Auth" component={AuthScreen} />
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
