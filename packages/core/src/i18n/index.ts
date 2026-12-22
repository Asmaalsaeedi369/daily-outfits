// All text shown to the user lives in en.json and ar.json.
// Screens never type text directly: they call t("some.key").

import ar from "./ar.json";
import en from "./en.json";

export const languages = ["en", "ar"] as const;
export type Language = (typeof languages)[number];
export type Direction = "ltr" | "rtl";

export const defaultLanguage: Language = "en";

type Messages = typeof en;

/** Every valid key, written with dots: "demo.title". */
type KeysOf<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${KeysOf<T[K]>}`;
}[keyof T & string];

export type TranslationKey = KeysOf<Messages>;
export type TranslationParams = Record<string, string | number>;
export type Translate = (key: TranslationKey, params?: TranslationParams) => string;

const messages: Record<Language, Messages> = { en, ar };

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && (languages as readonly string[]).includes(value);
}

/** Arabic is right-to-left. */
export function getDirection(language: Language): Direction {
  return language === "ar" ? "rtl" : "ltr";
}

function lookup(tree: unknown, key: string): string | undefined {
  let node: unknown = tree;
  for (const part of key.split(".")) {
    if (typeof node !== "object" || node === null) return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === "string" ? node : undefined;
}

/**
 * Returns the text for a key in the given language.
 * `{name}` placeholders are replaced from `params`. Numbers keep Western digits (0-9)
 * in both languages. If a text is missing we fall back to English, then to the key.
 */
export function t(language: Language, key: TranslationKey, params?: TranslationParams): string {
  const template = lookup(messages[language], key) ?? lookup(messages[defaultLanguage], key) ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = params[name];
    return value === undefined ? match : String(value);
  });
}

/** A `t` that already knows the language. */
export function createTranslator(language: Language): Translate {
  return (key, params) => t(language, key, params);
}
