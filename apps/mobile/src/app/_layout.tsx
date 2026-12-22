import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { defaultLanguage, isLanguage, type Language } from "@daily-outfits/core";
import { LanguageProvider } from "@daily-outfits/ui";

/** Where the phone remembers the chosen language. It moves to the user's profile in M5. */
const LANGUAGE_KEY = "language";

function saveLanguage(language: Language) {
  // If saving fails the app still works. The choice is just not remembered next time.
  AsyncStorage.setItem(LANGUAGE_KEY, language).catch(() => {});
}

export default function RootLayout() {
  // null means "still reading the saved language".
  const [initialLanguage, setInitialLanguage] = useState<Language | null>(null);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(LANGUAGE_KEY)
      .catch(() => null)
      .then((saved) => {
        if (!cancelled) setInitialLanguage(isLanguage(saved) ? saved : defaultLanguage);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (initialLanguage === null) return null;

  return (
    <SafeAreaProvider>
      <LanguageProvider initialLanguage={initialLanguage} onLanguageChange={saveLanguage}>
        <Stack screenOptions={{ headerShown: false }} />
        <StatusBar style="dark" />
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
