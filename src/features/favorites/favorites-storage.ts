import AsyncStorage from "@react-native-async-storage/async-storage";

/** Unchanged from earlier releases so existing users keep their favorites. */
export const FAVORITES_STORAGE_KEY = "dogFavorites";

/** Reads the saved favorite breed names. Corrupt or missing data yields `[]`. */
export async function loadFavorites(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    const names = parsed.filter(
      (item): item is string => typeof item === "string",
    );
    return [...new Set(names)];
  } catch {
    return [];
  }
}

export async function saveFavorites(names: readonly string[]): Promise<void> {
  await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(names));
}
