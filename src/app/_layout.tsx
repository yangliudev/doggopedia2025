import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
  type Theme,
} from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";

import { FavoritesProvider } from "@/features/favorites/favorites-provider";
import { useTheme } from "@/hooks/use-theme";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const { scheme, colors } = useTheme();

  // React Navigation's own theme, in the app's colours, so screen backgrounds,
  // the tab bar and headers match the rest of the UI.
  const navigationTheme = useMemo<Theme>(() => {
    const base = scheme === "dark" ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.accent,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.divider,
      },
    };
  }, [scheme, colors]);

  const pushedScreenOptions = {
    headerBackTitle: "Back",
    headerStyle: { backgroundColor: colors.header },
    headerTintColor: colors.text,
    headerShadowVisible: false,
  } as const;

  return (
    <FavoritesProvider>
      <ThemeProvider value={navigationTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="breed/[name]"
            options={{ ...pushedScreenOptions, title: "" }}
          />
          <Stack.Screen
            name="compare"
            options={{ ...pushedScreenOptions, title: "Compare breeds" }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </FavoritesProvider>
  );
}
