import { SectionList, StyleSheet } from "react-native";

import { CenteredMessage } from "@/components/ui/centered-message";
import { ThemedView } from "@/components/ui/themed-view";

import { BreedListItem } from "./components/breed-list-item";
import { SearchBar } from "./components/search-bar";
import { SectionHeader } from "./components/section-header";
import { useBreedListViewModel } from "./use-breed-list-view-model";

export default function BreedListScreen() {
  const { searchQuery, setSearchQuery, clearSearch, sections, openBreed } =
    useBreedListViewModel();

  return (
    <ThemedView style={styles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={clearSearch}
      />

      {sections.length === 0 ? (
        <CenteredMessage
          icon="magnifyingglass"
          message={`No dog breeds found matching "${searchQuery}"`}
        />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(name) => name}
          renderSectionHeader={({ section }) => (
            <SectionHeader title={section.title} />
          )}
          renderItem={({ item }) => (
            <BreedListItem name={item} onPress={openBreed} />
          )}
          stickySectionHeadersEnabled
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={styles.listContent}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
