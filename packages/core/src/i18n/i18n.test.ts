import { describe, expect, it } from "vitest";

import ar from "./ar.json";
import en from "./en.json";
import { createTranslator, getDirection, isLanguage, t, type TranslationKey } from "./index";

/** Turns { a: { b: "x" } } into { "a.b": "x" }. */
function flatten(tree: object, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [name, value] of Object.entries(tree)) {
    const key = prefix ? `${prefix}.${name}` : name;
    if (typeof value === "string") out[key] = value;
    else Object.assign(out, flatten(value as object, key));
  }
  return out;
}

function placeholders(text: string): string[] {
  return [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1] ?? "").sort();
}

const enFlat = flatten(en);
const arFlat = flatten(ar);

describe("language files", () => {
  it("have exactly the same keys in English and Arabic", () => {
    expect(Object.keys(arFlat).sort()).toEqual(Object.keys(enFlat).sort());
  });

  it("have no empty text", () => {
    for (const [key, value] of Object.entries({ ...enFlat, ...arFlat })) {
      expect(value.trim(), key).not.toBe("");
    }
  });

  it("use the same placeholders in both languages", () => {
    for (const key of Object.keys(enFlat)) {
      expect(placeholders(arFlat[key] ?? ""), key).toEqual(placeholders(enFlat[key] ?? ""));
    }
  });

  it("use Western digits only", () => {
    for (const [key, value] of Object.entries(arFlat)) {
      expect(/[\u0660-\u0669\u06F0-\u06F9]/.test(value), key).toBe(false);
    }
  });
});

describe("t()", () => {
  it("returns the text in the asked language", () => {
    expect(t("en", "demo.save")).toBe("Save");
    expect(t("ar", "demo.save")).toBe("حفظ");
  });

  it("fills placeholders and keeps Western digits", () => {
    expect(t("en", "demo.taps", { count: 3 })).toBe("Taps: 3");
    expect(t("ar", "demo.taps", { count: 12 })).toBe("عدد النقرات: 12");
  });

  it("leaves a placeholder in place when no value is given", () => {
    expect(t("en", "demo.taps")).toBe("Taps: {count}");
  });

  it("returns the key when the text does not exist", () => {
    expect(t("ar", "demo.doesNotExist" as TranslationKey)).toBe("demo.doesNotExist");
  });

  it("createTranslator remembers the language", () => {
    expect(createTranslator("ar")("language.label")).toBe("اللغة");
  });
});

describe("direction", () => {
  it("is right-to-left for Arabic only", () => {
    expect(getDirection("ar")).toBe("rtl");
    expect(getDirection("en")).toBe("ltr");
  });

  it("recognises supported languages", () => {
    expect(isLanguage("ar")).toBe(true);
    expect(isLanguage("fr")).toBe(false);
    expect(isLanguage(undefined)).toBe(false);
  });
});
