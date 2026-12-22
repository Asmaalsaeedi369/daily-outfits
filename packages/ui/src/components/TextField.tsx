import { useState } from "react";
import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";
import { colors, fontSize, radius, size, spacing } from "@daily-outfits/core";

import { useLanguage } from "../language/LanguageProvider";
import { fontFamily } from "../theme";
import { AppText } from "./AppText";

type TextFieldProps = Omit<TextInputProps, "style" | "placeholderTextColor"> & {
  label: string;
  /** A hint under the field. Hidden when there is an error. */
  helperText?: string;
  /** An error under the field. Also turns the border red. */
  errorText?: string;
};

/** A labelled text input. It takes `value` and `onChangeText`, so it fits react-hook-form later. */
export function TextField({
  label,
  helperText,
  errorText,
  onFocus,
  onBlur,
  editable = true,
  ...rest
}: TextFieldProps) {
  const { isRtl } = useLanguage();
  const [focused, setFocused] = useState(false);
  const hasError = Boolean(errorText);

  return (
    <View style={styles.wrapper}>
      <AppText variant="label">{label}</AppText>
      <TextInput
        {...rest}
        editable={editable}
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[
          styles.input,
          { textAlign: isRtl ? "right" : "left", writingDirection: isRtl ? "rtl" : "ltr" },
          focused && styles.inputFocused,
          hasError && styles.inputError,
          !editable && styles.inputDisabled,
        ]}
      />
      {hasError ? (
        <AppText variant="caption" tone="danger" accessibilityLiveRegion="polite">
          {errorText}
        </AppText>
      ) : helperText ? (
        <AppText variant="caption" tone="muted">
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs, alignSelf: "stretch" },
  input: {
    minHeight: size.touchTarget,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    color: colors.text,
    fontFamily,
    fontSize: fontSize.md,
  },
  inputFocused: { borderColor: colors.primary },
  inputError: { borderColor: colors.danger },
  inputDisabled: { backgroundColor: colors.disabledBackground, color: colors.disabledText },
});
