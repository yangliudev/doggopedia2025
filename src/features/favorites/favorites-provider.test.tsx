import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, renderHook, waitFor } from "@testing-library/react-native";
import type { PropsWithChildren } from "react";

import { FavoritesProvider, useFavorites } from "./favorites-provider";
import { FAVORITES_STORAGE_KEY } from "./favorites-storage";

function wrapper({ children }: PropsWithChildren) {
  return <FavoritesProvider>{children}</FavoritesProvider>;
}

async function renderFavorites() {
  const hook = await renderHook(() => useFavorites(), { wrapper });
  await waitFor(() => expect(hook.result.current.isLoaded).toBe(true));
  return hook;
}

async function savedFavorites() {
  const raw = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

describe("FavoritesProvider", () => {
  it("loads saved favorites from storage", async () => {
    await AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(["Beagle"]),
    );

    const { result } = await renderFavorites();

    expect(result.current.favorites).toEqual(["Beagle"]);
    expect(result.current.isFavorite("Beagle")).toBe(true);
    expect(result.current.isFavorite("Pug")).toBe(false);
  });

  it("toggles a favorite on and off and persists each change", async () => {
    const { result } = await renderFavorites();

    let isNowFavorite: boolean | undefined;
    await act(async () => {
      isNowFavorite = await result.current.toggleFavorite("Pug");
    });
    expect(isNowFavorite).toBe(true);
    expect(result.current.favorites).toEqual(["Pug"]);
    await expect(savedFavorites()).resolves.toEqual(["Pug"]);

    await act(async () => {
      isNowFavorite = await result.current.toggleFavorite("Pug");
    });
    expect(isNowFavorite).toBe(false);
    expect(result.current.favorites).toEqual([]);
    await expect(savedFavorites()).resolves.toEqual([]);
  });

  it("keeps favorites in the order they were added", async () => {
    const { result } = await renderFavorites();

    await act(async () => {
      await result.current.toggleFavorite("Pug");
      await result.current.toggleFavorite("Akita");
      await result.current.toggleFavorite("Beagle");
    });

    expect(result.current.favorites).toEqual(["Pug", "Akita", "Beagle"]);
  });

  it("removes a favorite", async () => {
    await AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(["Pug", "Beagle"]),
    );
    const { result } = await renderFavorites();

    await act(async () => {
      await result.current.removeFavorite("Pug");
    });

    expect(result.current.favorites).toEqual(["Beagle"]);
    await expect(savedFavorites()).resolves.toEqual(["Beagle"]);
  });

  it("rolls back and rejects when saving fails", async () => {
    const { result } = await renderFavorites();
    const setItem = jest
      .spyOn(AsyncStorage, "setItem")
      .mockRejectedValueOnce(new Error("disk full"));

    await act(async () => {
      await expect(result.current.toggleFavorite("Pug")).rejects.toThrow(
        "disk full",
      );
    });

    expect(result.current.favorites).toEqual([]);
    expect(result.current.isFavorite("Pug")).toBe(false);
    setItem.mockRestore();
  });

  it("throws a helpful error outside the provider", async () => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {});

    await expect(renderHook(() => useFavorites())).rejects.toThrow(
      "useFavorites must be used within a FavoritesProvider",
    );
    error.mockRestore();
  });
});
