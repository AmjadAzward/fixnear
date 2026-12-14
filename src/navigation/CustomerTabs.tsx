import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useTabOptions } from "./tabOptions";
import HomeScreen from "../screens/customer/HomeScreen";
import ExploreScreen from "../screens/customer/ExploreScreen";
import BookingsScreen from "../screens/customer/BookingsScreen";
import MessagesScreen from "../screens/customer/MessagesScreen";
import ProfileScreen from "../screens/customer/ProfileScreen";

const Tab = createBottomTabNavigator();
const icons: any = {
  Home: "home",
  Explore: "compass",
  Bookings: "calendar",
  Messages: "chatbubbles",
  Profile: "person",
};

export default function CustomerTabs() {
  const options = useTabOptions(icons);
  return (
    <Tab.Navigator screenOptions={options}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Bookings" component={BookingsScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
