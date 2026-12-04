import { SectionList, StyleSheet, TouchableOpacity, View } from "react-native";

import { CenteredMessage } from "@/components/ui/centered-message";
import { ThemedText } from "@/components/ui/themed-text";
import { ThemedView } from "@/components/ui/themed-view";
import { Spacing } from "@/constants/theme";
import { isExtinct } from "@/utils/breed-info";
import { describeBreed, getBreedTraits } from "@/utils/breed-traits";

import { AppFooter } from "./components/app-footer";
import { BreedListItem } from "./components/breed-list-item";
import { FactCard } from "./components/fact-card";
import { FilterButton } from "./components/filter-button";
import { FilterSheet } from "./components/filter-sheet";
import { SearchBar } from "./components/search-bar";
import { SectionHeader } from "./components/section-header";
import { useBreedListViewModel } from "./use-breed-list-view-model";

function subtitleFor(breed: string): string | undefined {
  const traits = getBreedTraits(breed);
  return traits && describeBreed(traits);
}

export default function BreedListScreen() {
  const {
    searchQuery,
    setSearchQuery,
    clearSearch,
    filters,
    setFilters,
    clearFilters,
    activeFilterCount,
    isFilterSheetOpen,
    openFilters,
    closeFilters,
    sections,
    resultCount,
    openBreed,
    fact,
    nextFact,
  } = useBreedListViewModel();

  const filterSummary =
    activeFilterCount > 0 ? (
      <View style={styles.summary}>
        <ThemedText type="small" tone="muted">
          {resultCount} {resultCount === 1 ? "breed matches" : "breeds match"}{" "}
          your filters
        </ThemedText>
        <TouchableOpacity
          onPress={clearFilters}
          accessibilityRole="button"
          hitSlop={8}
        >
          <ThemedText type="smallSemiBold" tone="accent">
            Clear filters
          </ThemedText>
        </TouchableOpacity>
      </View>
    ) : null;

  return (
    <ThemedView style={styles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={clearSearch}
        accessory={
          <FilterButton activeCount={activeFilterCount} onPress={openFilters} />
        }
      />

      {sections.length === 0 ? (
        <CenteredMessage
          icon="magnifyingglass"
          message={
            searchQuery
              ? `No dog breeds found matching "${searchQuery}"`
              : "No dog breeds match your filters"
          }
        >
          {activeFilterCount > 0 && (
            <TouchableOpacity
              onPress={clearFilters}
              accessibilityRole="button"
              style={styles.emptyClear}
            >
              <ThemedText type="defaultSemiBold" tone="accent">
                Clear filters
              </ThemedText>
            </TouchableOpacity>
          )}
        </CenteredMessage>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(name) => name}
          ListHeaderComponent={
            fact ? (
              <FactCard fact={fact} onNext={nextFact} />
            ) : (
              (filterSummary ?? undefined)
            )
          }
          ListFooterComponent={AppFooter}
          renderSectionHeader={({ section }) => (
            <SectionHeader title={section.title} />
          )}
          renderItem={({ item, index, section }) => (
            <BreedListItem
              name={item}
              subtitle={subtitleFor(item)}
              extinct={isExtinct(item)}
              isFirst={index === 0}
              isLast={index === section.data.length - 1}
              onPress={openBreed}
            />
          )}
          stickySectionHeadersEnabled
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={styles.listContent}
        />
      )}

      <FilterSheet
        visible={isFilterSheetOpen}
        filters={filters}
        onChange={setFilters}
        resultCount={resultCount}
        onClose={closeFilters}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
  },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: Spacing.sm,
  },
  emptyClear: {
    marginTop: Spacing.lg,
  },
});
