import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { FavoritesProvider } from "@/features/favorites/favorites-provider";
import { useTheme } from "@/hooks/use-theme";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const { scheme, colors } = useTheme();

  return (
    <FavoritesProvider>
      <ThemeProvider value={scheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="breed/[name]"
            options={{
              title: "",
              headerBackTitle: "Back",
              headerStyle: { backgroundColor: colors.primary },
            }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </FavoritesProvider>
  );
}
