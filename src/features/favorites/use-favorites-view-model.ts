import { router } from "expo-router";
import { useCallback } from "react";
import { Alert } from "react-native";

import { navigateToBreed } from "@/features/breed-detail/navigation";
import { getBreedTraits } from "@/utils/breed-traits";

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

  const openCompare = useCallback(() => {
    router.push("/compare");
  }, []);

  // Comparing needs at least two favorites with trait data.
  const canCompare =
    favorites.filter((breed) => getBreedTraits(breed)).length >= 2;

  return {
    favorites,
    isLoading: !isLoaded,
    openBreed: navigateToBreed,
    confirmRemove,
    browseBreeds,
    canCompare,
    openCompare,
  };
}
