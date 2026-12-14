import MessagesScreen from "../screens/customer/MessagesScreen";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import ProviderDashboardScreen from "../screens/provider/ProviderDashboardScreen";
import ProviderRequestsScreen from "../screens/provider/ProviderRequestsScreen";
import ProviderJobsScreen from "../screens/provider/ProviderJobsScreen";
import ProviderEarningsScreen from "../screens/provider/ProviderEarningsScreen";
import ProviderProfileManagementScreen from "../screens/provider/ProviderProfileManagementScreen";
import { colors } from "../theme";

const Tab = createBottomTabNavigator();
const icons: any = {
  Messages: "chatbubbles",
  Dashboard: "grid",
  Requests: "notifications",
  Jobs: "briefcase",
  Earnings: "wallet",
  Profile: "person",
};

export default function ProviderTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.teal,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Dashboard" component={ProviderDashboardScreen} />
      <Tab.Screen name="Requests" component={ProviderRequestsScreen} />
      <Tab.Screen name="Jobs" component={ProviderJobsScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Earnings" component={ProviderEarningsScreen} />
      <Tab.Screen name="Profile" component={ProviderProfileManagementScreen} />
    </Tab.Navigator>
  );
}
