import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

import { CenteredMessage } from "@/components/ui/centered-message";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { ThemedView } from "@/components/ui/themed-view";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

import { FavoriteCard } from "./components/favorite-card";
import { useFavoritesViewModel } from "./use-favorites-view-model";

const COLUMNS = 2;
const GAP = Spacing.md;

export default function FavoritesScreen() {
  const { colors } = useTheme();
  const { width: screenWidth } = useWindowDimensions();
  const {
    favorites,
    isLoading,
    openBreed,
    confirmRemove,
    browseBreeds,
    canCompare,
    openCompare,
  } = useFavoritesViewModel();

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
          title="No favorites yet"
          message="Add breeds to your favorites and they will appear here"
        >
          <TouchableOpacity
            style={[styles.browseButton, { backgroundColor: colors.accent }]}
            onPress={browseBreeds}
            accessibilityRole="button"
          >
            <ThemedText type="defaultSemiBold" tone="onAccent">
              Explore Dog Breeds
            </ThemedText>
            <IconSymbol
              name="pawprint.fill"
              size={16}
              color={colors.onAccent}
            />
          </TouchableOpacity>
        </CenteredMessage>
      </ThemedView>
    );
  }

  const cardWidth =
    (screenWidth - Spacing.lg * 2 - GAP * (COLUMNS - 1)) / COLUMNS;

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(name) => name}
        numColumns={COLUMNS}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <ThemedText tone="muted">
              {favorites.length} {favorites.length === 1 ? "breed" : "breeds"}{" "}
              saved
            </ThemedText>
            {canCompare && (
              <TouchableOpacity
                style={[styles.compareButton, { borderColor: colors.accent }]}
                onPress={openCompare}
                accessibilityRole="button"
              >
                <IconSymbol
                  name="arrow.left.arrow.right"
                  size={16}
                  color={colors.accent}
                />
                <ThemedText type="smallSemiBold" tone="accent">
                  Compare
                </ThemedText>
              </TouchableOpacity>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <FavoriteCard
            name={item}
            width={cardWidth}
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
  browseButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    minHeight: 48,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.pill,
    marginTop: Spacing.xl,
  },
  listContent: {
    padding: Spacing.lg,
    gap: GAP,
  },
  columns: {
    gap: GAP,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 36,
  },
  compareButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 36,
    borderWidth: 1,
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
  },
});
