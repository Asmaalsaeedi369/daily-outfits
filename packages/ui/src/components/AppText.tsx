import { StyleSheet, Text, type TextProps } from "react-native";
import { colors, fontSize, fontWeight } from "@daily-outfits/core";

import { useLanguage } from "../language/LanguageProvider";
import { fontFamily } from "../theme";

type Variant = "title" | "heading" | "body" | "label" | "caption";
type Tone = "default" | "muted" | "danger";

type AppTextProps = TextProps & {
  variant?: Variant;
  tone?: Tone;
  /** Centre the text instead of following the language direction. */
  center?: boolean;
};

/** Text that uses the tokens and lines up on the correct side for the language. */
export function AppText({
  variant = "body",
  tone = "default",
  center = false,
  style,
  ...rest
}: AppTextProps) {
  const { isRtl } = useLanguage();

  return (
    <Text
      {...rest}
      style={[
        styles.base,
        variants[variant],
        tones[tone],
        {
          textAlign: center ? "center" : isRtl ? "right" : "left",
          writingDirection: isRtl ? "rtl" : "ltr",
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: { fontFamily, color: colors.text },
});

const variants = StyleSheet.create({
  title: { fontSize: fontSize.xxl, lineHeight: 36, fontWeight: fontWeight.bold },
  heading: { fontSize: fontSize.lg, lineHeight: 26, fontWeight: fontWeight.semibold },
  body: { fontSize: fontSize.md, lineHeight: 24, fontWeight: fontWeight.regular },
  label: { fontSize: fontSize.sm, lineHeight: 20, fontWeight: fontWeight.medium },
  caption: { fontSize: fontSize.sm, lineHeight: 20, fontWeight: fontWeight.regular },
});

const tones = StyleSheet.create({
  default: { color: colors.text },
  muted: { color: colors.textMuted },
  danger: { color: colors.danger },
});
