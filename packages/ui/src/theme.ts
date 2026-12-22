import { Platform } from "react-native";

/**
 * Font for all text.
 * Phone: the system font (it already covers Arabic).
 * Web: the fonts loaded by the website. The first has no Arabic letters,
 * so the browser uses the second one for Arabic text.
 */
export const fontFamily: string | undefined =
  Platform.OS === "web"
    ? "var(--font-latin), var(--font-arabic), system-ui, sans-serif"
    : undefined;
