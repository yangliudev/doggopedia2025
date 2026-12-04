import { useCallback, useMemo, useState } from "react";

import breeds from "@/data/dog-breeds.json";
import { navigateToBreed } from "@/features/breed-detail/navigation";
import { filterBreeds, groupBreedsByLetter } from "@/utils/breeds";

export function useBreedListViewModel(allBreeds: readonly string[] = breeds) {
  const [searchQuery, setSearchQuery] = useState("");

  const sections = useMemo(
    () => groupBreedsByLetter(filterBreeds(allBreeds, searchQuery)),
    [allBreeds, searchQuery],
  );

  const clearSearch = useCallback(() => setSearchQuery(""), []);

  return {
    searchQuery,
    setSearchQuery,
    clearSearch,
    sections,
    openBreed: navigateToBreed,
  };
}
