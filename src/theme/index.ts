import { DefaultTheme } from "@react-navigation/native";
export const colors = {
  navy: "#103C39",
  blue: "#007462",
  blueSoft: "#E0F5EF",
  teal: "#008672",
  tealSoft: "#E8F7F3",
  background: "#F4F7F6",
  surface: "#FFFFFF",
  text: "#152F30",
  textSecondary: "#546B6C",
  border: "#D9E5E2",
  success: "#107547",
  warning: "#F59E0B",
  error: "#B32C31",
  info: "#007462",
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 };
export const radius = { sm: 10, md: 14, lg: 16, xl: 24, full: 999 };

export const typography = {
  display: { fontSize: 28, fontFamily: "JakartaExtra", lineHeight: 34 },
  h1: { fontSize: 26, letterSpacing: -0.8, fontFamily: "JakartaExtra", lineHeight: 34 },
  h2: { fontSize: 20, letterSpacing: -0.5, fontFamily: "JakartaBold", lineHeight: 26 },
  h3: { fontSize: 17, fontFamily: "JakartaBold", lineHeight: 23 },
  body: { fontSize: 15, fontFamily: "Jakarta", lineHeight: 22 },
  small: { fontSize: 13, fontFamily: "Jakarta", lineHeight: 18 },
  label: { fontSize: 13, fontFamily: "JakartaSemi", lineHeight: 16 },
  button: { fontSize: 15, fontFamily: "JakartaBold", lineHeight: 20 },
} as const;

export const shadow = {
  card: {
    shadowColor: "#0F172A",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
};

export const navigation = {
  ...DefaultTheme,
  colors: {
    primary: colors.blue,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.error,
  },
};
