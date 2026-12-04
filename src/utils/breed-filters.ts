import { isExtinct } from "./breed-info";
import {
  getBreedSize,
  getBreedTraits,
  type BreedGroup,
  type BreedSize,
} from "./breed-traits";

export const ENERGY_LEVELS = ["low", "moderate", "high"] as const;
export type EnergyLevel = (typeof ENERGY_LEVELS)[number];

export const ENERGY_LABELS: Record<EnergyLevel, string> = {
  low: "Low",
  moderate: "Moderate",
  high: "High",
};

/** A rating at or above this counts as "good with". */
export const GOOD_WITH_MIN_RATING = 4;

export interface BreedFilters {
  /** Empty means any size. */
  sizes: readonly BreedSize[];
  /** Empty means any energy level. */
  energy: readonly EnergyLevel[];
  /** Empty means any group. */
  groups: readonly BreedGroup[];
  goodWithKids: boolean;
  goodWithDogs: boolean;
  hideExtinct: boolean;
}

export const NO_FILTERS: BreedFilters = {
  sizes: [],
  energy: [],
  groups: [],
  goodWithKids: false,
  goodWithDogs: false,
  hideExtinct: false,
};

export function getEnergyLevel(rating: number): EnergyLevel {
  if (rating <= 2) return "low";
  if (rating === 3) return "moderate";
  return "high";
}

/** True when a filter needs trait data, so breeds without it can't match. */
export function usesTraitFilters(filters: BreedFilters): boolean {
  return (
    filters.sizes.length > 0 ||
    filters.energy.length > 0 ||
    filters.groups.length > 0 ||
    filters.goodWithKids ||
    filters.goodWithDogs
  );
}

/** Number of filter sections in use, for the Filters button badge. */
export function countActiveFilters(filters: BreedFilters): number {
  return [
    filters.sizes.length > 0,
    filters.energy.length > 0,
    filters.groups.length > 0,
    filters.goodWithKids,
    filters.goodWithDogs,
    filters.hideExtinct,
  ].filter(Boolean).length;
}

export function matchesFilters(breed: string, filters: BreedFilters): boolean {
  if (filters.hideExtinct && isExtinct(breed)) {
    return false;
  }
  if (!usesTraitFilters(filters)) {
    return true;
  }

  const traits = getBreedTraits(breed);
  if (!traits) {
    return false;
  }

  return (
    (filters.sizes.length === 0 ||
      filters.sizes.includes(getBreedSize(traits))) &&
    (filters.energy.length === 0 ||
      filters.energy.includes(getEnergyLevel(traits.energy))) &&
    (filters.groups.length === 0 || filters.groups.includes(traits.group)) &&
    (!filters.goodWithKids || traits.goodWithKids >= GOOD_WITH_MIN_RATING) &&
    (!filters.goodWithDogs || traits.goodWithDogs >= GOOD_WITH_MIN_RATING)
  );
}

/** Adds `value` to the list, or removes it if it is already there. */
export function toggleValue<T>(values: readonly T[], value: T): T[] {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}
