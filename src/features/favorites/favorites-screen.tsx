import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

import { CenteredMessage } from "@/components/ui/centered-message";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { ThemedView } from "@/components/ui/themed-view";
import { useTheme } from "@/hooks/use-theme";

import { FavoriteCard } from "./components/favorite-card";
import { useFavoritesViewModel } from "./use-favorites-view-model";

export default function FavoritesScreen() {
  const { colors } = useTheme();
  const { favorites, isLoading, openBreed, confirmRemove, browseBreeds } =
    useFavoritesViewModel();

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <CenteredMessage loading message="Loading your favorites..." />
      </ThemedView>
    );
  }

  if (favorites.length === 0) {
    return (
      <ThemedView style={styles.container}>
        <CenteredMessage
          icon="heart.slash"
          iconSize={80}
          title="No favorites yet"
          message="Add breeds to your favorites and they will appear here"
        >
          <TouchableOpacity
            style={[styles.browseButton, { backgroundColor: colors.tint }]}
            onPress={browseBreeds}
            accessibilityRole="button"
          >
            <ThemedText
              style={[styles.browseButtonText, { color: colors.onTint }]}
            >
              Explore Dog Breeds
            </ThemedText>
            <IconSymbol name="pawprint.fill" size={16} color={colors.onTint} />
          </TouchableOpacity>
        </CenteredMessage>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.container, styles.padded]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <ThemedText type="title" style={styles.headerTitle}>
          My Favorite Dogs
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          {favorites.length} {favorites.length === 1 ? "breed" : "breeds"} saved
        </ThemedText>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(name) => name}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <FavoriteCard
            name={item}
            onPress={openBreed}
            onRemove={confirmRemove}
          />
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  padded: {
    padding: 16,
  },
  browseButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 24,
    gap: 8,
  },
  browseButtonText: {
    fontWeight: "600",
  },
  header: {
    marginBottom: 16,
    borderBottomWidth: 1,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  listContent: {
    paddingBottom: 20,
  },
});
