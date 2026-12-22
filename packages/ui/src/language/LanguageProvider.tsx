import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { useStore } from "zustand";
import { createStore, type StoreApi } from "zustand/vanilla";
import {
  colors,
  createTranslator,
  getDirection,
  type Direction,
  type Language,
  type Translate,
} from "@daily-outfits/core";

type LanguageState = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<StoreApi<LanguageState> | null>(null);

type LanguageProviderProps = {
  /** The language to start with (saved choice, or the default). */
  initialLanguage: Language;
  /** Called after the user picks a language, so the app can save it. */
  onLanguageChange?: (language: Language) => void;
  children: ReactNode;
};

/**
 * Holds the chosen language and sets the layout direction for everything inside it.
 * Arabic flips the whole tree to right-to-left at once, with no app restart.
 */
export function LanguageProvider({
  initialLanguage,
  onLanguageChange,
  children,
}: LanguageProviderProps) {
  // One store per provider. A global store would be shared between visitors on the web server.
  const [store] = useState(() =>
    createStore<LanguageState>((set, get) => ({
      language: initialLanguage,
      setLanguage: (language) => {
        if (language === get().language) return;
        set({ language });
        onLanguageChange?.(language);
      },
    })),
  );

  const language = useStore(store, (state) => state.language);
  const direction = getDirection(language);

  return (
    <LanguageContext.Provider value={store}>
      <View style={[styles.root, { direction }]}>{children}</View>
    </LanguageContext.Provider>
  );
}

export type LanguageApi = {
  language: Language;
  direction: Direction;
  isRtl: boolean;
  /** Returns the text for a key in the current language. */
  t: Translate;
  setLanguage: (language: Language) => void;
};

export function useLanguage(): LanguageApi {
  const store = useContext(LanguageContext);
  if (!store) throw new Error("useLanguage must be used inside <LanguageProvider>.");

  const language = useStore(store, (state) => state.language);
  const setLanguage = useStore(store, (state) => state.setLanguage);

  return useMemo(() => {
    const direction = getDirection(language);
    return {
      language,
      direction,
      isRtl: direction === "rtl",
      t: createTranslator(language),
      setLanguage,
    };
  }, [language, setLanguage]);
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
});
