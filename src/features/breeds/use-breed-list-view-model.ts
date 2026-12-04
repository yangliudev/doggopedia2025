import { useCallback, useMemo, useState } from "react";

import breeds from "@/data/dog-breeds.json";
import { navigateToBreed } from "@/features/breed-detail/navigation";
import { useCarousel } from "@/hooks/use-carousel";
import {
  NO_FILTERS,
  countActiveFilters,
  matchesFilters,
  type BreedFilters,
} from "@/utils/breed-filters";
import { filterBreeds, groupBreedsByLetter } from "@/utils/breeds";
import { getDailyIndex } from "@/utils/daily-index";

import { DOG_FACTS } from "./dog-facts";

export function useBreedListViewModel(
  allBreeds: readonly string[] = breeds,
  facts: readonly string[] = DOG_FACTS,
) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<BreedFilters>(NO_FILTERS);
  const [isFilterSheetOpen, setFilterSheetOpen] = useState(false);
  const factCarousel = useCarousel(facts.length, getDailyIndex(facts.length));

  const matchingBreeds = useMemo(
    () =>
      filterBreeds(allBreeds, searchQuery).filter((breed) =>
        matchesFilters(breed, filters),
      ),
    [allBreeds, searchQuery, filters],
  );
  const sections = useMemo(
    () => groupBreedsByLetter(matchingBreeds),
    [matchingBreeds],
  );

  const activeFilterCount = countActiveFilters(filters);
  const isNarrowed = searchQuery !== "" || activeFilterCount > 0;

  const clearSearch = useCallback(() => setSearchQuery(""), []);
  const clearFilters = useCallback(() => setFilters(NO_FILTERS), []);
  const openFilters = useCallback(() => setFilterSheetOpen(true), []);
  const closeFilters = useCallback(() => setFilterSheetOpen(false), []);

  return {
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
    resultCount: matchingBreeds.length,
    openBreed: navigateToBreed,
    // The fact card only shows on the full, unfiltered list.
    fact: isNarrowed ? null : (facts[factCarousel.index] ?? null),
    nextFact: factCarousel.next,
  };
}
