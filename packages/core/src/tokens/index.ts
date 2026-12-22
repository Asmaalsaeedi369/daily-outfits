// Design tokens: the one place for colours, spacing and sizes.
// Both the phone app and the website read from here. Light mode only for now.

export const colors = {
  background: "#FAFAF7",
  surface: "#FFFFFF",
  surfaceMuted: "#F1F0EA",
  text: "#1C1C1A",
  textMuted: "#62625D",
  border: "#DEDDD6",
  borderStrong: "#B9B8B0",
  primary: "#0F5E5A",
  primaryPressed: "#0B4744",
  onPrimary: "#FFFFFF",
  primarySoft: "#E3EFEE",
  danger: "#B3261E",
  disabledBackground: "#E7E6E0",
  disabledText: "#8C8B85",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const fontSize = {
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
} as const;

export const fontWeight = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

export const size = {
  /** Smallest size for anything the user taps (accessibility rule). */
  touchTarget: 44,
  /** Widest a column of content gets on big screens. */
  contentMaxWidth: 560,
} as const;

/** Phone is under `tablet`, desktop starts at `desktop`. */
export const breakpoints = {
  tablet: 768,
  desktop: 1200,
} as const;

export const tokens = {
  colors,
  spacing,
  radius,
  fontSize,
  fontWeight,
  size,
  breakpoints,
} as const;

export type ColorToken = keyof typeof colors;
