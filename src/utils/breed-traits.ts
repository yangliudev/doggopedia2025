/**
 * Trait data for about 220 common breeds, bundled in `breed-traits.json`.
 *
 * - Weight and height come from the breed's Wikipedia infobox where it gives
 *   a range, and were filled in by hand otherwise.
 * - Lifespans, groups and the 1–5 ratings are Doggopedia's own approximate
 *   guide. They weren't copied from any kennel club's ratings.
 */
import traitsData from "@/data/breed-traits.json";

export const BREED_GROUPS = [
  "companion",
  "herding",
  "hound",
  "sporting",
  "terrier",
  "toy",
  "working",
] as const;
export type BreedGroup = (typeof BREED_GROUPS)[number];

export const GROUP_LABELS: Record<BreedGroup, string> = {
  companion: "Companion",
  herding: "Herding",
  hound: "Hound",
  sporting: "Sporting",
  terrier: "Terrier",
  toy: "Toy",
  working: "Working",
};

export const BREED_SIZES = ["small", "medium", "large", "giant"] as const;
export type BreedSize = (typeof BREED_SIZES)[number];

export const SIZE_LABELS: Record<BreedSize, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
  giant: "Giant",
};

/** Ratings run from 1 (least) to 5 (most). */
export const RATING_KEYS = [
  "energy",
  "shedding",
  "trainability",
  "barking",
  "goodWithKids",
  "goodWithDogs",
] as const;
export type RatingKey = (typeof RATING_KEYS)[number];

export const RATING_LABELS: Record<RatingKey, string> = {
  energy: "Energy",
  shedding: "Shedding",
  trainability: "Trainability",
  barking: "Barking",
  goodWithKids: "Good with kids",
  goodWithDogs: "Good with other dogs",
};

export const MAX_RATING = 5;

export type Range = readonly [min: number, max: number];

export type BreedTraits = {
  group: BreedGroup;
  weightKg: Range;
  heightCm: Range;
  lifespanYears: Range;
} & Record<RatingKey, number>;

// JSON imports widen tuples to arrays and unions to strings. The data test in
// breed-traits.test.ts checks that every entry really has this shape.
const TRAITS = traitsData as unknown as Readonly<Record<string, BreedTraits>>;

/** Every breed that has trait data. */
export const BREEDS_WITH_TRAITS: readonly string[] = Object.keys(TRAITS);

export function getBreedTraits(breed: string): BreedTraits | undefined {
  return TRAITS[breed];
}

const average = ([min, max]: Range) => (min + max) / 2;

/**
 * Size class from the breed's average weight. Very tall breeds count as
 * giant from 40 kg, so the Irish Wolfhound is giant but the Bloodhound isn't.
 */
export function getBreedSize(
  traits: Pick<BreedTraits, "weightKg" | "heightCm">,
): BreedSize {
  const averageKg = average(traits.weightKg);
  if (averageKg <= 10) return "small";
  if (averageKg <= 25) return "medium";
  if (averageKg > 50 || (averageKg >= 40 && average(traits.heightCm) >= 75)) {
    return "giant";
  }
  return "large";
}

/** "9–11 kg", or "9 kg" when both ends are equal. */
export function formatRange([min, max]: Range, unit: string): string {
  return min === max ? `${min} ${unit}` : `${min}–${max} ${unit}`;
}

/** "Medium · Hound" */
export function describeBreed(traits: BreedTraits): string {
  return `${SIZE_LABELS[getBreedSize(traits)]} · ${GROUP_LABELS[traits.group]}`;
}
