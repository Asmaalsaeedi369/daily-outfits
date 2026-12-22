import type { Metadata } from "next";
import { Geist, IBM_Plex_Sans_Arabic } from "next/font/google";
import { cookies } from "next/headers";
import { defaultLanguage, getDirection, isLanguage } from "@daily-outfits/core";

import "./globals.css";
import { LANGUAGE_COOKIE } from "./language";
import { Providers } from "./providers";

const latinFont = Geist({
  variable: "--font-latin",
  subsets: ["latin"],
  // Without this, a stand-in copy of Arial is added right after Geist.
  // Arial has Arabic letters, so Arabic text would never reach the Arabic font below.
  adjustFontFallback: false,
});

const arabicFont = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Daily Outfits",
  description: "Daily outfits, chosen for you every morning",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The saved language is read on the server, so the page arrives in the right
  // language and direction with no flicker.
  const saved = (await cookies()).get(LANGUAGE_COOKIE)?.value;
  const language = isLanguage(saved) ? saved : defaultLanguage;

  return (
    <html
      lang={language}
      dir={getDirection(language)}
      className={`${latinFont.variable} ${arabicFont.variable}`}
    >
      <body>
        <Providers initialLanguage={language}>{children}</Providers>
      </body>
    </html>
  );
}
