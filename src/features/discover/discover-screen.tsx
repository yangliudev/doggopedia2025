import { ScrollView, StyleSheet, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { navigateToBreed } from "@/features/breed-detail/navigation";
import { useTheme } from "@/hooks/use-theme";

import { AnatomyCard } from "./components/anatomy-card";
import { AppFooter } from "./components/app-footer";
import { CareTipsCard } from "./components/care-tips-card";
import { CategoryCarousel } from "./components/category-carousel";
import { FactCarousel } from "./components/fact-carousel";
import { PopularBreedsCard } from "./components/popular-breeds-card";
import { SectionTitle } from "./components/section-title";
import {
  CARE_TIP_SECTIONS,
  DOG_CATEGORIES,
  DOG_FACTS,
  POPULAR_BREEDS,
} from "./content";

export default function DiscoverScreen() {
  const { colors } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.hero, { borderBottomColor: colors.border }]}>
        <ThemedText type="title" style={styles.heroTitle}>
          Discover Dogs
        </ThemedText>
        <View style={styles.heroSubtitleRow}>
          <ThemedText style={styles.heroSubtitle}>
            Learn about different breeds, care tips, and fascinating dog facts
          </ThemedText>
          <IconSymbol
            name="pawprint.fill"
            size={24}
            color={colors.tint}
            style={styles.heroIcon}
          />
        </View>
      </View>

      <FactCarousel facts={DOG_FACTS} />

      <SectionTitle>Dog Categories</SectionTitle>
      <CategoryCarousel categories={DOG_CATEGORIES} />

      <SectionTitle>Dog Anatomy</SectionTitle>
      <AnatomyCard />

      <SectionTitle>Dog Care Tips</SectionTitle>
      <CareTipsCard sections={CARE_TIP_SECTIONS} />

      <PopularBreedsCard breeds={POPULAR_BREEDS} onSelect={navigateToBreed} />

      <AppFooter />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  hero: {
    marginBottom: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  heroTitle: {
    fontSize: 29,
    marginBottom: 12,
    fontWeight: "700",
  },
  heroSubtitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroSubtitle: {
    fontSize: 16,
    opacity: 0.8,
    lineHeight: 22,
    flex: 1,
  },
  heroIcon: {
    marginLeft: 8,
    opacity: 0.8,
  },
});
