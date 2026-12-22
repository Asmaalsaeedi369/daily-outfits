import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fontSize, fontWeight, radius, size, spacing } from "@daily-outfits/core";

import { fontFamily } from "../theme";

type ButtonProps = {
  /** The text on the button. Pass text from t(), never typed text. */
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  /** Shows a spinner and blocks taps. */
  loading?: boolean;
  /** Stretch to the full width of the parent. */
  fullWidth?: boolean;
  testID?: string;
};

export function Button({
  label,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  fullWidth = false,
  testID,
}: ButtonProps) {
  const blocked = disabled || loading;
  const isPrimary = variant === "primary";
  const textColor = disabled ? colors.disabledText : isPrimary ? colors.onPrimary : colors.primary;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: blocked, busy: loading }}
      disabled={blocked}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && (isPrimary ? styles.primaryPressed : styles.secondaryPressed),
        disabled && styles.disabled,
        fullWidth && styles.fullWidth,
      ]}
    >
      <View style={styles.content}>
        {loading ? <ActivityIndicator size="small" color={textColor} /> : null}
        <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: size.touchTarget,
    minWidth: size.touchTarget,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: { backgroundColor: colors.primary, borderColor: colors.primary },
  primaryPressed: { backgroundColor: colors.primaryPressed, borderColor: colors.primaryPressed },
  secondary: { backgroundColor: colors.surface, borderColor: colors.borderStrong },
  secondaryPressed: { backgroundColor: colors.primarySoft },
  disabled: {
    backgroundColor: colors.disabledBackground,
    borderColor: colors.disabledBackground,
  },
  fullWidth: { alignSelf: "stretch" },
  // A row follows the language direction, so the spinner sits before the text in both.
  content: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  label: {
    fontFamily,
    fontSize: fontSize.md,
    lineHeight: 24,
    fontWeight: fontWeight.semibold,
    textAlign: "center",
  },
});
