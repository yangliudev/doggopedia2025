import { useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { Tag } from "@/components/ui/tag";
import { ThemedText } from "@/components/ui/themed-text";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

import { BreedHeroImage } from "./components/breed-hero-image";
import { BreedTraitsCard } from "./components/breed-traits-card";
import { FavoriteButton } from "./components/favorite-button";
import { useBreedDetailViewModel } from "./use-breed-detail-view-model";

export default function BreedDetailScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const breedName = (Array.isArray(name) ? name[0] : name) ?? "";

  const { colors } = useTheme();
  const {
    isLoading,
    isExtinct,
    traits,
    paragraphs,
    imageUrl,
    isFavorite,
    toggleFavorite,
    openWikipedia,
  } = useBreedDetailViewModel(breedName);

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.scrollContent}
    >
      <BreedHeroImage imageUrl={imageUrl} isLoading={isLoading} />

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <ThemedText type="title" style={styles.title}>
            {breedName}
          </ThemedText>
          <FavoriteButton isFavorite={isFavorite} onPress={toggleFavorite} />
        </View>

        {isExtinct && <Tag label="Extinct breed" style={styles.tag} />}

        {traits && <BreedTraitsCard traits={traits} />}

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          About
        </ThemedText>

        {isLoading ? (
          <View style={styles.loading}>
            <ActivityIndicator color={colors.accent} />
            <ThemedText tone="muted">
              Fetching information about {breedName}...
            </ThemedText>
          </View>
        ) : (
          <>
            <View style={styles.description}>
              {paragraphs.map((paragraph, index) => (
                <ThemedText key={index} style={styles.paragraph}>
                  {paragraph}
                </ThemedText>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.wikiButton, { backgroundColor: colors.accent }]}
              onPress={openWikipedia}
              activeOpacity={0.8}
              accessibilityRole="link"
            >
              <ThemedText type="defaultSemiBold" tone="onAccent">
                Read full article on Wikipedia
              </ThemedText>
              <IconSymbol
                name="arrow.up.right.square"
                size={20}
                color={colors.onAccent}
              />
            </TouchableOpacity>

            <ThemedText type="caption" tone="muted" style={styles.credit}>
              Text from Wikipedia, available under CC BY-SA 4.0.
            </ThemedText>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  content: {
    padding: Spacing.xl,
    paddingTop: Spacing.lg,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  title: {
    flex: 1,
    textTransform: "capitalize",
  },
  tag: {
    alignSelf: "flex-start",
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    marginBottom: Spacing.sm,
  },
  loading: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  description: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  paragraph: {
    lineHeight: 26,
  },
  wikiButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    minHeight: 50,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.md,
  },
  credit: {
    textAlign: "center",
    marginTop: Spacing.md,
  },
});
