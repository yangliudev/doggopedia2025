import { useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { useTheme } from "@/hooks/use-theme";

import { BreedHeroImage } from "./components/breed-hero-image";
import { FavoriteButton } from "./components/favorite-button";
import { useBreedDetailViewModel } from "./use-breed-detail-view-model";

export default function BreedDetailScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const breedName = (Array.isArray(name) ? name[0] : name) ?? "";

  const { colors } = useTheme();
  const {
    isLoading,
    description,
    imageUrl,
    isFavorite,
    toggleFavorite,
    openWikipedia,
  } = useBreedDetailViewModel(breedName);

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <BreedHeroImage imageUrl={imageUrl} isLoading={isLoading} />

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.tint} />
          <ThemedText style={styles.loadingText}>
            Fetching information about {breedName}...
          </ThemedText>
        </View>
      ) : (
        <>
          <View style={styles.titleRow}>
            <ThemedText type="title" style={styles.title}>
              {breedName}
            </ThemedText>
            <FavoriteButton isFavorite={isFavorite} onPress={toggleFavorite} />
          </View>

          <ThemedText style={styles.description}>{description}</ThemedText>

          <TouchableOpacity
            style={[
              styles.wikiButton,
              { backgroundColor: colors.tint, shadowColor: colors.tint },
            ]}
            onPress={openWikipedia}
            activeOpacity={0.8}
            accessibilityRole="link"
          >
            <ThemedText
              style={[styles.wikiButtonText, { color: colors.onTint }]}
            >
              Read full article on Wikipedia
            </ThemedText>
            <IconSymbol
              name="arrow.up.right.square"
              size={20}
              color={colors.onTint}
            />
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textTransform: "capitalize",
    flex: 1,
  },
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    minHeight: 200,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    opacity: 0.7,
  },
  description: {
    lineHeight: 26,
    fontSize: 16,
    marginBottom: 30,
    letterSpacing: 0.3,
  },
  wikiButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 30,
    gap: 10,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  wikiButtonText: {
    fontWeight: "700",
    fontSize: 16,
  },
});
