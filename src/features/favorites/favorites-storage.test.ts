import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  FAVORITES_STORAGE_KEY,
  loadFavorites,
  saveFavorites,
} from "./favorites-storage";

describe("favorites storage", () => {
  it("keeps the storage key used by earlier releases", () => {
    expect(FAVORITES_STORAGE_KEY).toBe("dogFavorites");
  });

  it("returns an empty list when nothing is saved", async () => {
    await expect(loadFavorites()).resolves.toEqual([]);
  });

  it("round-trips saved favorites in order", async () => {
    await saveFavorites(["Pug", "Beagle"]);
    await expect(loadFavorites()).resolves.toEqual(["Pug", "Beagle"]);
  });

  it("reads data written by earlier releases", async () => {
    await AsyncStorage.setItem("dogFavorites", JSON.stringify(["Akita"]));
    await expect(loadFavorites()).resolves.toEqual(["Akita"]);
  });

  it("returns an empty list for corrupt JSON", async () => {
    await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, "{not json");
    await expect(loadFavorites()).resolves.toEqual([]);
  });

  it("returns an empty list when the saved value is not an array", async () => {
    await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify({ a: 1 }));
    await expect(loadFavorites()).resolves.toEqual([]);
  });

  it("drops non-string entries and duplicates", async () => {
    await AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(["Pug", 42, null, "Pug", "Beagle"]),
    );
    await expect(loadFavorites()).resolves.toEqual(["Pug", "Beagle"]);
  });
});
