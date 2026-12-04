import { useCallback, useMemo, useState } from "react";

import { navigateToBreed } from "@/features/breed-detail/navigation";
import { useFavorites } from "@/features/favorites/favorites-provider";
import { getBreedTraits } from "@/utils/breed-traits";

export const MAX_COMPARED = 3;

export function useCompareViewModel() {
  const { favorites, isLoaded } = useFavorites();

  const comparable = useMemo(
    () => favorites.filter((breed) => getBreedTraits(breed)),
    [favorites],
  );
  const withoutTraits = useMemo(
    () => favorites.filter((breed) => !getBreedTraits(breed)),
    [favorites],
  );

  // null until the user changes the selection: then the first few favorites.
  const [picked, setPicked] = useState<string[] | null>(null);
  const selection = (picked ?? comparable.slice(0, MAX_COMPARED)).filter(
    (breed) => comparable.includes(breed),
  );

  const toggleBreed = useCallback(
    (breed: string) => {
      setPicked((current) => {
        const base = (current ?? comparable.slice(0, MAX_COMPARED)).filter(
          (item) => comparable.includes(item),
        );
        if (base.includes(breed)) {
          return base.filter((item) => item !== breed);
        }
        return base.length < MAX_COMPARED ? [...base, breed] : base;
      });
    },
    [comparable],
  );

  return {
    isLoading: !isLoaded,
    comparable,
    withoutTraits,
    selection,
    canSelectMore: selection.length < MAX_COMPARED,
    toggleBreed,
    openBreed: navigateToBreed,
  };
}
