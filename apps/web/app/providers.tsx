"use client";

import { useServerInsertedHTML } from "next/navigation";
import type { ReactNode } from "react";
import { getDirection, type Language } from "@daily-outfits/core";
import { LanguageProvider, getServerStyleSheet } from "@daily-outfits/ui";

import { LANGUAGE_COOKIE } from "./language";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

/** Saves the choice in a cookie and flips the page direction. */
function rememberLanguage(language: Language) {
  document.cookie = `${LANGUAGE_COOKIE}=${language}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
  document.documentElement.lang = language;
  document.documentElement.dir = getDirection(language);
}

export function Providers({
  initialLanguage,
  children,
}: {
  initialLanguage: Language;
  children: ReactNode;
}) {
  // Send the components' CSS with the first page, so it does not flash unstyled.
  useServerInsertedHTML(() => {
    const sheet = getServerStyleSheet();
    if (!sheet) return null;
    return <style id={sheet.id} dangerouslySetInnerHTML={{ __html: sheet.textContent }} />;
  });

  return (
    <LanguageProvider initialLanguage={initialLanguage} onLanguageChange={rememberLanguage}>
      {children}
    </LanguageProvider>
  );
}
