import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  colors,
  fontSize,
  fontWeight,
  languages,
  radius,
  size,
  spacing,
} from "@daily-outfits/core";

import { useLanguage } from "../language/LanguageProvider";
import { fontFamily } from "../theme";

/** Two buttons, one per language. The chosen one is filled. */
export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={t("language.label")}
      style={styles.row}
    >
      {languages.map((option) => {
        const selected = option === language;
        return (
          <Pressable
            key={option}
            testID={`language-${option}`}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            onPress={() => setLanguage(option)}
            style={[styles.option, selected && styles.optionSelected]}
          >
            <Text style={[styles.label, selected && styles.labelSelected]}>
              {t(`language.${option}`)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignSelf: "flex-start",
    padding: spacing.xs,
    gap: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
  },
  option: {
    minHeight: size.touchTarget,
    minWidth: 96,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  optionSelected: { backgroundColor: colors.primary },
  label: {
    fontFamily,
    fontSize: fontSize.md,
    lineHeight: 24,
    fontWeight: fontWeight.medium,
    color: colors.text,
  },
  labelSelected: { color: colors.onPrimary },
});
