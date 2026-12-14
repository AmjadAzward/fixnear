import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, typography, shadow } from "../theme";

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
};

export function Button({ title, onPress, variant = "primary", loading, disabled, icon, style }: ButtonProps) {
  const styles = {
    primary: { backgroundColor: colors.blue, color: "#fff" },
    secondary: { backgroundColor: colors.blueSoft, color: colors.blue },
    ghost: { backgroundColor: "transparent", color: colors.blue },
    danger: { backgroundColor: "#FEE2E2", color: colors.error },
  }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled || !!loading }}
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        s.button,
        { backgroundColor: styles.backgroundColor, opacity: disabled ? 0.5 : pressed ? 0.92 : 1 },
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={styles.color} /> : null}
      {icon && !loading ? (
        <Ionicons name={icon} size={18} color={styles.color} style={{ marginRight: 8 }} />
      ) : null}
      <Text style={[typography.button, { color: styles.color, flexShrink: 1, textAlign: "center" }]}>
        {title}
      </Text>
    </Pressable>
  );
}

export function Input({ label, error, icon, trailing, ...props }: any) {
  const [focused, focus] = React.useState(false);
  return (
    <View style={{ marginBottom: 20 }}>
      {label ? <Text style={[typography.label, s.label]}>{label}</Text> : null}
      <View
        style={[
          s.input,
          focused && { borderColor: colors.blue, backgroundColor: "#f7fffc" },
          error && { borderColor: colors.error },
        ]}
      >
        {icon && <Ionicons name={icon} size={19} color={focused ? colors.blue : colors.textSecondary} />}
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor="#718384"
          onFocus={() => focus(true)}
          onBlur={() => focus(false)}
          style={{
            flex: 1,
            minWidth: 0,
            minHeight: 52,
            fontFamily: "Jakarta",
            fontSize: 16,
            color: colors.text,
            paddingVertical: 12,
            outlineWidth: 0,
          }}
          {...props}
        />
        {trailing}
      </View>
      {error ? <Text style={[typography.small, { color: colors.error, marginTop: 6 }]}>{error}</Text> : null}
    </View>
  );
}
export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[s.card, shadow.card, style]}>{children}</View>;
}

export function Badge({
  label,
  tone = "info",
  style,
}: {
  label: string;
  tone?: "info" | "success" | "warning" | "error" | "teal";
  style?: ViewStyle;
}) {
  const map = {
    info: { bg: colors.blueSoft, fg: colors.blue },
    success: { bg: "#DCFCE7", fg: colors.success },
    warning: { bg: "#FEF3C7", fg: "#B45309" },
    error: { bg: "#FEE2E2", fg: colors.error },
    teal: { bg: colors.tealSoft, fg: colors.teal },
  }[tone];
  return (
    <View style={[s.badge, { backgroundColor: map.bg }, style]}>
      <Text style={[typography.label, { color: map.fg }]}>{label}</Text>
    </View>
  );
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
}) {
  return (
    <View style={s.header}>
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          style={s.iconButton}
        >
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </Pressable>
      ) : null}
      <View style={{ flex: 1 }}>
        <Text style={[typography.h1, { color: colors.text }]}>{title}</Text>
        {subtitle ? (
          <Text style={[typography.small, { color: colors.textSecondary, marginTop: 4 }]}>{subtitle}</Text>
        ) : null}
      </View>
    </View>
  );
}

export function EmptyState({ icon, title, message, action }: any) {
  return (
    <View style={s.empty}>
      <View style={s.emptyIcon}>
        <Ionicons name={icon} size={28} color={colors.blue} />
      </View>
      <Text style={[typography.h3, { color: colors.text, marginTop: 16, textAlign: "center" }]}>{title}</Text>
      <Text style={[typography.body, { color: colors.textSecondary, marginTop: 8, textAlign: "center" }]}>
        {message}
      </Text>
      {action}
    </View>
  );
}

export function SectionTitle({ title, action }: { title: string; action?: string }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
      }}
    >
      <Text style={[typography.h2, { color: colors.text }]}>{title}</Text>
      {action ? <Text style={[typography.label, { color: colors.blue }]}>{action}</Text> : null}
    </View>
  );
}

const s = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: radius.md,
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 54,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: 16,
    color: colors.text,
    backgroundColor: colors.surface,
  },
  label: { color: colors.text, marginBottom: 8 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.full, alignSelf: "flex-start" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 18,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  empty: { alignItems: "center", padding: 32 },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.blueSoft,
    alignItems: "center",
    justifyContent: "center",
  },
});
