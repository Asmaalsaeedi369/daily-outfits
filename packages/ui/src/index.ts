"use client";
// Shared components and screens for the phone app and the website.
// "use client" tells the website these components run in the browser. The phone app ignores it.

export { AppText } from "./components/AppText";
export { Button } from "./components/Button";
export { EmptyState } from "./components/EmptyState";
export { LanguageSwitch } from "./components/LanguageSwitch";
export { TextField } from "./components/TextField";
export { LanguageProvider, useLanguage, type LanguageApi } from "./language/LanguageProvider";
export { DesignSystemScreen } from "./screens/DesignSystemScreen";
export { getServerStyleSheet } from "./webStyles";
