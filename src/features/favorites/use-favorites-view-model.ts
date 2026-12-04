import { router } from "expo-router";
import { useCallback } from "react";
import { Alert } from "react-native";

import { navigateToBreed } from "@/features/breed-detail/navigation";

import { useFavorites } from "./favorites-provider";

export function useFavoritesViewModel() {
  const { favorites, isLoaded, removeFavorite } = useFavorites();

  const confirmRemove = useCallback(
    (name: string) => {
      Alert.alert("Remove Favorite", `Remove ${name} from your favorites?`, [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => {
            removeFavorite(name).catch((error: unknown) => {
              console.error("Failed to remove favorite", error);
              Alert.alert(
                "Error",
                "Could not update favorites. Please try again.",
              );
            });
          },
        },
      ]);
    },
    [removeFavorite],
  );

  const browseBreeds = useCallback(() => {
    router.navigate("/");
  }, []);

  return {
    favorites,
    isLoading: !isLoaded,
    openBreed: navigateToBreed,
    confirmRemove,
    browseBreeds,
  };
}
