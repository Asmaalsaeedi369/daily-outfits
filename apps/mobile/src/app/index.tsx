import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@daily-outfits/core";
import { DesignSystemScreen } from "@daily-outfits/ui";

// Temporary screen for milestone M1. Real screens replace it in later milestones.
export default function Home() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <DesignSystemScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
});
