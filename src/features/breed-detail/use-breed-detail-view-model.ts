import * as Haptics from "expo-haptics";
import * as WebBrowser from "expo-web-browser";
import { useCallback } from "react";
import { Alert } from "react-native";

import { useFavorites } from "@/features/favorites/favorites-provider";
import { useBreedSummary } from "@/hooks/use-breed-summary";
import {
  getWikipediaArticleUrl,
  toProxiedImageUrl,
} from "@/services/wikipedia";

const IMAGE_SIZE = { width: 500, height: 400 };

export const NO_INFORMATION_MESSAGE =
  "No information available for this dog breed.";
export const LOAD_ERROR_MESSAGE =
  "Unable to load information. Please check your connection and try again.";

export function useBreedDetailViewModel(name: string) {
  const summary = useBreedSummary(name);
  const { isFavorite, toggleFavorite } = useFavorites();

  const description =
    summary.status === "success"
      ? summary.data.extract || NO_INFORMATION_MESSAGE
      : summary.status === "error"
        ? LOAD_ERROR_MESSAGE
        : "";

  const thumbnailUrl = summary.data?.thumbnailUrl;
  const imageUrl = thumbnailUrl
    ? toProxiedImageUrl(thumbnailUrl, IMAGE_SIZE)
    : null;

  const onToggleFavorite = useCallback(async () => {
    try {
      const isNowFavorite = await toggleFavorite(name);
      if (isNowFavorite) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    } catch (error) {
      console.error("Failed to update favorites", error);
      Alert.alert("Error", "Could not update favorites. Please try again.");
    }
  }, [name, toggleFavorite]);

  const openWikipedia = useCallback(() => {
    WebBrowser.openBrowserAsync(getWikipediaArticleUrl(name));
  }, [name]);

  return {
    isLoading: summary.status === "loading",
    description,
    imageUrl,
    isFavorite: isFavorite(name),
    toggleFavorite: onToggleFavorite,
    openWikipedia,
  };
}
