import { Colors, type ThemeColors, type ThemeName } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export interface Theme {
  scheme: ThemeName;
  colors: ThemeColors;
}

/**
 * Returns the active colour scheme and its palette.
 * Falls back to the light theme when the platform reports no preference.
 */
export function useTheme(): Theme {
  const scheme: ThemeName = useColorScheme() === "dark" ? "dark" : "light";
  return { scheme, colors: Colors[scheme] };
}
