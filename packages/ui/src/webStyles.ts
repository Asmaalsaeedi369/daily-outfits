import { StyleSheet } from "react-native";

type WebStyleSheet = { id: string; textContent: string };

/**
 * Website only. Returns the CSS that the components made while the server built the page,
 * so the page can arrive already styled. On the phone this returns null.
 */
export function getServerStyleSheet(): WebStyleSheet | null {
  const webStyleSheet = StyleSheet as unknown as { getSheet?: () => WebStyleSheet };
  return typeof webStyleSheet.getSheet === "function" ? webStyleSheet.getSheet() : null;
}
