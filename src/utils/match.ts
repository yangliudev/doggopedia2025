import { isExtinct } from "./breed-info";
import {
  BREEDS_WITH_TRAITS,
  getBreedSize,
  getBreedTraits,
  type BreedSize,
  type BreedTraits,
} from "./breed-traits";

export interface MatchAnswers {
  home: "apartment" | "smallYard" | "bigYard";
  activity: "relaxed" | "moderate" | "active";
  kids: "yes" | "no";
  otherDogs: "yes" | "no";
  shedding: "minimal" | "some" | "any";
  experience: "first" | "experienced";
  barking: "quiet" | "some" | "any";
}

export interface BreedMatch {
  breed: string;
  /** 0–100, higher is a better fit. */
  score: number;
  traits: BreedTraits;
}

/** How badly each size fits each home, from 0 (fine) to 1 (poor). */
const SIZE_PENALTY: Record<MatchAnswers["home"], Record<BreedSize, number>> = {
  apartment: { small: 0, medium: 0.3, large: 0.8, giant: 1 },
  smallYard: { small: 0, medium: 0, large: 0.3, giant: 0.7 },
  bigYard: { small: 0, medium: 0, large: 0, giant: 0 },
};

const TARGET_ENERGY: Record<MatchAnswers["activity"], number> = {
  relaxed: 2,
  moderate: 3,
  active: 5,
};

/** Highest acceptable shedding or barking rating before the score drops. */
const TOLERANCE: Record<"minimal" | "quiet" | "some" | "any", number> = {
  minimal: 2,
  quiet: 2,
  some: 3,
  any: 5,
};

/** 0 when `rating` is at most `limit`, rising to 1 at a rating of 5. */
function overBy(rating: number, limit: number): number {
  return limit >= 5 ? 0 : Math.max(0, rating - limit) / (5 - limit);
}

/** 0 when `rating` is at least `minimum`, rising to 1 at a rating of 1. */
function underBy(rating: number, minimum: number): number {
  return Math.max(0, minimum - rating) / (minimum - 1);
}

/** Scores how well a breed fits the answers, from 0 to 100. */
export function scoreBreed(traits: BreedTraits, answers: MatchAnswers): number {
  const penalties: [weight: number, penalty: number][] = [
    [1, SIZE_PENALTY[answers.home][getBreedSize(traits)]],
    [1.5, Math.abs(traits.energy - TARGET_ENERGY[answers.activity]) / 4],
    [1.5, answers.kids === "yes" ? underBy(traits.goodWithKids, 4) : 0],
    [1, answers.otherDogs === "yes" ? underBy(traits.goodWithDogs, 4) : 0],
    [1, overBy(traits.shedding, TOLERANCE[answers.shedding])],
    [1, answers.experience === "first" ? underBy(traits.trainability, 4) : 0],
    [1, overBy(traits.barking, TOLERANCE[answers.barking])],
  ];

  const totalWeight = penalties.reduce((sum, [weight]) => sum + weight, 0);
  const totalPenalty = penalties.reduce(
    (sum, [weight, penalty]) => sum + weight * penalty,
    0,
  );
  return Math.round(100 * (1 - totalPenalty / totalWeight));
}

/** Tie-breaker: among equally good fits, easier-going breeds come first. */
function easeOfOwnership(traits: BreedTraits): number {
  return traits.trainability + traits.goodWithKids + traits.goodWithDogs;
}

/**
 * The best-fitting living breeds, best first. Ties go to the easier-going
 * breed, then to name order.
 */
export function findMatches(
  answers: MatchAnswers,
  limit = 10,
  breeds: readonly string[] = BREEDS_WITH_TRAITS,
): BreedMatch[] {
  const matches: BreedMatch[] = [];
  for (const breed of breeds) {
    const traits = getBreedTraits(breed);
    if (traits && !isExtinct(breed)) {
      matches.push({ breed, traits, score: scoreBreed(traits, answers) });
    }
  }

  return matches
    .sort(
      (a, b) =>
        b.score - a.score ||
        easeOfOwnership(b.traits) - easeOfOwnership(a.traits) ||
        a.breed.localeCompare(b.breed),
    )
    .slice(0, limit);
}
