import { DefaultTheme } from "@react-navigation/native";
export const colors = {
  navy: "#142D4E", blue: "#2563EB", blueSoft: "#EFF6FF", teal: "#0F9D8A", tealSoft: "#E8F7F3",
  background: "#F8FAFC", surface: "#FFFFFF", text: "#172033", textSecondary: "#64748B",
  border: "#E2E8F0", success: "#16A34A", warning: "#F59E0B", error: "#DC2626", info: "#2563EB",
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 };
export const radius = { sm: 10, md: 14, lg: 16, xl: 24, full: 999 };

export const typography = {
  display: { fontSize: 28, fontWeight: "700", lineHeight: 34 },
  h1: { fontSize: 24, fontWeight: "700", lineHeight: 30 },
  h2: { fontSize: 20, fontWeight: "600", lineHeight: 26 },
  h3: { fontSize: 17, fontWeight: "600", lineHeight: 23 },
  body: { fontSize: 15, fontWeight: "400", lineHeight: 22 },
  small: { fontSize: 13, fontWeight: "400", lineHeight: 18 },
  label: { fontSize: 12, fontWeight: "500", lineHeight: 16 },
  button: { fontSize: 15, fontWeight: "600", lineHeight: 20 },
} as const;

export const shadow = {
  card: { shadowColor: "#0F172A", shadowOpacity: 0.06, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
};

export const navigation = {
  ...DefaultTheme,
  colors: { primary: colors.blue, background: colors.background, card: colors.surface, text: colors.text, border: colors.border, notification: colors.error },
};
