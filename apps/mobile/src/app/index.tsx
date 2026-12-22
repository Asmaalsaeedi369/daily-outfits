import { StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { APP_NAME } from "@daily-outfits/core";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{APP_NAME}</Text>
      <Text style={styles.subtitle}>Milestone M0: project setup</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  title: { fontSize: 28, fontWeight: "700", color: "#1F2937" },
  subtitle: { marginTop: 8, fontSize: 16, color: "#6B7280" },
});
