import { StyleSheet, View } from "react-native";
import { colors, radius, spacing } from "@daily-outfits/core";

import { AppText } from "./AppText";
import { Button } from "./Button";

type EmptyStateProps = {
  title: string;
  text?: string;
  /** Text for the one action. Shown only when `onAction` is also given. */
  actionLabel?: string;
  onAction?: () => void;
};

/** Shown in place of an empty list: a short message and one thing to do. */
export function EmptyState({ title, text, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.box}>
      <AppText variant="heading" center>
        {title}
      </AppText>
      {text ? (
        <AppText tone="muted" center>
          {text}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <View style={styles.action}>
          <Button label={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  action: { marginTop: spacing.sm },
});
