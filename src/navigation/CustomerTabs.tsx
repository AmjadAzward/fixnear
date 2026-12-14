import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "../screens/customer/HomeScreen";
import ExploreScreen from "../screens/customer/ExploreScreen";
import BookingsScreen from "../screens/customer/BookingsScreen";
import MessagesScreen from "../screens/customer/MessagesScreen";
import ProfileScreen from "../screens/customer/ProfileScreen";
import { colors } from "../theme";

const Tab = createBottomTabNavigator();
const icons: any = { Home: "home", Explore: "compass", Bookings: "calendar", Messages: "chatbubbles", Profile: "person" };

export default function CustomerTabs() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({ headerShown: false, tabBarActiveTintColor: colors.blue, tabBarInactiveTintColor: colors.textSecondary, tabBarStyle: { height: 68, paddingTop: 6 }, tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} size={size} color={color} /> })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Bookings" component={BookingsScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
