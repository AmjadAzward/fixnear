import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../theme";
import type { BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";

export function useTabOptions(icons: Record<string, string>) {
  const { width } = useWindowDimensions();
  const inset = useSafeAreaInsets().bottom;
  const compact = width < 440 && Object.keys(icons).length > 5;
  const labels: Record<string, string> = {
    Dashboard: "Home",
    Requests: "Inbox",
    Messages: "Chat",
    Earnings: "Income",
  };
  return ({ route }: { route: { name: string } }): BottomTabNavigationOptions => ({
    headerShown: false,
    tabBarAccessibilityLabel: route.name,
    tabBarLabel: compact ? (labels[route.name] ?? route.name) : route.name,
    tabBarLabelPosition: width >= 800 ? "beside-icon" : "below-icon",
    tabBarLabelStyle: { fontFamily: "JakartaSemi", fontSize: width < 360 ? 10 : width >= 800 ? 14 : 11 },
    tabBarActiveTintColor: colors.blue,
    tabBarInactiveTintColor: colors.textSecondary,
    tabBarStyle: {
      height: 68 + inset,
      paddingBottom: 9 + inset,
      paddingTop: 7,
      borderTopColor: colors.border,
    },
    tabBarIcon: ({ focused, color }) => (
      <Ionicons
        name={(icons[route.name] + (focused ? "" : "-outline")) as keyof typeof Ionicons.glyphMap}
        color={color}
        size={22}
      />
    ),
  });
}
