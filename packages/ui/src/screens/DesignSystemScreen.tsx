import { useState, type ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { colors, size, spacing } from "@daily-outfits/core";

import { AppText } from "../components/AppText";
import { Button } from "../components/Button";
import { EmptyState } from "../components/EmptyState";
import { LanguageSwitch } from "../components/LanguageSwitch";
import { TextField } from "../components/TextField";
import { useLanguage } from "../language/LanguageProvider";

/**
 * Temporary screen for milestone M1.
 * It shows the language switch and the first shared components, so we can check
 * English and Arabic (right-to-left) on the phone and on the website.
 */
export function DesignSystemScreen() {
  const { t } = useLanguage();
  const [taps, setTaps] = useState(0);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.column}>
        <View style={styles.header}>
          <AppText variant="title" accessibilityRole="header">
            {t("app.name")}
          </AppText>
          <AppText tone="muted">{t("app.tagline")}</AppText>
        </View>

        <Section title={t("language.label")}>
          <LanguageSwitch />
        </Section>

        <Section title={t("demo.title")}>
          <AppText tone="muted">{t("demo.subtitle")}</AppText>
        </Section>

        <Section title={t("demo.buttons")}>
          <View style={styles.buttonRow}>
            <Button
              testID="save-button"
              label={t("demo.save")}
              onPress={() => setTaps((count) => count + 1)}
            />
            <Button label={t("demo.cancel")} variant="secondary" onPress={() => setTaps(0)} />
          </View>
          <View style={styles.buttonRow}>
            <Button label={t("demo.saving")} loading />
            <Button label={t("demo.notAvailable")} disabled />
          </View>
          <AppText tone="muted" testID="tap-count">
            {t("demo.taps", { count: taps })}
          </AppText>
        </Section>

        <Section title={t("demo.fields")}>
          <TextField
            label={t("demo.nameLabel")}
            placeholder={t("demo.namePlaceholder")}
            helperText={t("demo.nameHelper")}
            value={name}
            onChangeText={setName}
          />
          <TextField
            label={t("demo.cityLabel")}
            placeholder={t("demo.cityPlaceholder")}
            errorText={city.trim() === "" ? t("demo.cityError") : undefined}
            value={city}
            onChangeText={setCity}
          />
        </Section>

        <Section title={t("demo.emptyState")}>
          <EmptyState
            title={t("demo.emptyTitle")}
            text={t("demo.emptyText")}
            actionLabel={t("demo.emptyAction")}
            onAction={() => setTaps((count) => count + 1)}
          />
        </Section>
      </View>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <AppText variant="heading" accessibilityRole="header">
        {title}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.xl, alignItems: "center" },
  column: { width: "100%", maxWidth: size.contentMaxWidth, gap: spacing.xxl },
  header: { gap: spacing.xs },
  section: { gap: spacing.md },
  buttonRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
});
