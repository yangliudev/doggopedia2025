/**
 * Design tokens: light and dark colour palettes, spacing and corner radii.
 * The type scale lives in `ThemedText`.
 *
 * The brand colour is #FFE4FF (the light header and the app icon). Every text
 * and button colour pair meets WCAG AA contrast in both modes: 4.5:1 for text,
 * 3:1 for meter segments against their track.
 */

const light = {
  /** Body text. */
  text: "#221A24",
  /** Secondary text: subtitles, captions, hints. */
  muted: "#665C69",
  /** Screen background. */
  background: "#FAF6FA",
  /** Rows, cards and inputs that sit on the background. */
  surface: "#FFFFFF",
  /** Navigation header: the brand pink. */
  header: "#FFE4FF",
  /** Buttons, links, selected chips and filled meter segments. */
  accent: "#9C3D9C",
  /** Text and icons on an `accent` fill. */
  onAccent: "#FFFFFF",
  /** Tinted cards, such as the fact of the day. */
  accentSoft: "#F8E3F8",
  /** Icons that aren't actions, e.g. chevrons and the search glass. */
  icon: "#7D5A80",
  border: "rgba(34, 26, 36, 0.12)",
  divider: "rgba(34, 26, 36, 0.07)",
  /** Empty meter segments. */
  track: "#E6DAE6",
  /** Background behind images that are loading or missing. */
  placeholder: "#F1E8F1",
  favorite: "#E0245E",
  danger: "#D93A3A",
  /** Dark wash behind controls drawn over photos. */
  scrim: "rgba(0, 0, 0, 0.5)",
};

export type ThemeColors = typeof light;

const dark: ThemeColors = {
  text: "#F4EEF5",
  muted: "#B5AAB8",
  background: "#151116",
  surface: "#211B23",
  header: "#2E2231",
  accent: "#E7A3E7",
  onAccent: "#2A0D2B",
  accentSoft: "#3A2840",
  icon: "#C7A9CA",
  border: "rgba(255, 255, 255, 0.12)",
  divider: "rgba(255, 255, 255, 0.07)",
  track: "#3F3544",
  placeholder: "#2A222C",
  favorite: "#FF5C8A",
  danger: "#FF6B6B",
  scrim: "rgba(0, 0, 0, 0.5)",
};

export const Colors = { light, dark } as const;

export type ThemeName = keyof typeof Colors;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;
