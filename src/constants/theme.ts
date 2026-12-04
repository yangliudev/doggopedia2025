/**
 * Colour palette for Doggopedia's light and dark modes.
 * Primary brand colour: #ffe4ff. The app uses the platform system font.
 */

const primaryColor = "#ffe4ff";
const tintColorLight = "#d178d1"; // Darker shade of the primary colour for contrast
const tintColorDark = "#f5b3f5"; // Lighter shade of the primary colour for dark mode

const light = {
  text: "#333333",
  background: "#fff",
  primary: primaryColor,
  tint: tintColorLight,
  onTint: "#fff",
  icon: "#8e4b8e",
  cardBackground: primaryColor,
  surface: "#f7f5f7",
  border: "rgba(0, 0, 0, 0.08)",
  divider: "rgba(0, 0, 0, 0.05)",
  muted: "#666666",
  searchBackground: "#f5f5f5",
  track: "#e0e0e0",
  placeholder: "rgba(0, 0, 0, 0.05)",
  inactiveDot: "#D0D0D0",
  overlay: "rgba(0, 0, 0, 0.4)",
  overlayButton: "rgba(0, 0, 0, 0.3)",
  favorite: "#ff4081",
  danger: "#ff6b6b",
  accentTeal: "#4b8e8e",
};

export type ThemeColors = typeof light;

const dark: ThemeColors = {
  text: "#ECEDEE",
  background: "#151718",
  primary: "#aa7caa",
  tint: tintColorDark,
  onTint: "#fff",
  icon: "#d7b3d7",
  cardBackground: "#2b2430",
  surface: "#1d1d1f",
  border: "rgba(255, 255, 255, 0.12)",
  divider: "rgba(255, 255, 255, 0.06)",
  muted: "#a7a7ad",
  searchBackground: "#232426",
  track: "rgba(255, 255, 255, 0.12)",
  placeholder: "rgba(255, 255, 255, 0.04)",
  inactiveDot: "#D0D0D0",
  overlay: "rgba(0, 0, 0, 0.4)",
  overlayButton: "rgba(0, 0, 0, 0.3)",
  favorite: "#ff4081",
  danger: "#ff6b6b",
  accentTeal: "#4b8e8e",
};

export const Colors = { light, dark } as const;

export type ThemeName = keyof typeof Colors;
