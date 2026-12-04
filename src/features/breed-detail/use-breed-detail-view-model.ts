import * as Haptics from "expo-haptics";
import * as WebBrowser from "expo-web-browser";
import { useCallback } from "react";
import { Alert } from "react-native";

import { useFavorites } from "@/features/favorites/favorites-provider";
import { useBreedSummary } from "@/hooks/use-breed-summary";
import { getWikipediaArticleUrl, sizeThumbnailUrl } from "@/services/wikipedia";
import { getWikipediaTitle, isExtinct } from "@/utils/breed-info";
import { getBreedTraits } from "@/utils/breed-traits";

/** Width of the breed page photo, in pixels. */
const IMAGE_WIDTH = 500;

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
  // Wikipedia separates the intro's paragraphs with line breaks.
  const paragraphs = description
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const thumbnailUrl = summary.data?.thumbnailUrl;
  const imageUrl = thumbnailUrl
    ? sizeThumbnailUrl(thumbnailUrl, IMAGE_WIDTH)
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

  // The article title Wikipedia resolved, which can differ from the breed name.
  const articleTitle = summary.data?.title ?? getWikipediaTitle(name);
  const openWikipedia = useCallback(() => {
    WebBrowser.openBrowserAsync(getWikipediaArticleUrl(articleTitle));
  }, [articleTitle]);

  return {
    isLoading: summary.status === "loading",
    isExtinct: isExtinct(name),
    traits: getBreedTraits(name),
    paragraphs,
    imageUrl,
    isFavorite: isFavorite(name),
    toggleFavorite: onToggleFavorite,
    openWikipedia,
  };
}
