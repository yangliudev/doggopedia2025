import { getBreedSize, getBreedTraits, type BreedTraits } from "./breed-traits";
import { findMatches, scoreBreed, type MatchAnswers } from "./match";

const CALM_FAMILY_FLAT: MatchAnswers = {
  home: "apartment",
  activity: "relaxed",
  kids: "yes",
  otherDogs: "no",
  shedding: "minimal",
  experience: "first",
  barking: "quiet",
};

const ACTIVE_EXPERIENCED: MatchAnswers = {
  home: "bigYard",
  activity: "active",
  kids: "no",
  otherDogs: "yes",
  shedding: "any",
  experience: "experienced",
  barking: "any",
};

function traits(overrides: Partial<BreedTraits> = {}): BreedTraits {
  return {
    group: "companion",
    weightKg: [5, 8],
    heightCm: [25, 30],
    lifespanYears: [12, 15],
    energy: 2,
    shedding: 1,
    trainability: 4,
    barking: 2,
    goodWithKids: 5,
    goodWithDogs: 5,
    ...overrides,
  };
}

describe("scoreBreed", () => {
  it("gives 100 to a breed that fits every answer", () => {
    expect(scoreBreed(traits(), CALM_FAMILY_FLAT)).toBe(100);
  });

  it("scores a poorer fit lower", () => {
    const perfect = scoreBreed(traits(), CALM_FAMILY_FLAT);
    const giant = scoreBreed(traits({ weightKg: [50, 70] }), CALM_FAMILY_FLAT);
    const notForKids = scoreBreed(
      traits({ goodWithKids: 1 }),
      CALM_FAMILY_FLAT,
    );

    expect(giant).toBeLessThan(perfect);
    expect(notForKids).toBeLessThan(perfect);
  });

  it("ignores preferences the answers don't care about", () => {
    expect(
      scoreBreed(
        traits({ energy: 5, shedding: 5, barking: 5, goodWithKids: 1 }),
        ACTIVE_EXPERIENCED,
      ),
    ).toBe(100);
  });

  it("stays between 0 and 100", () => {
    const worst = traits({
      weightKg: [60, 90],
      energy: 5,
      shedding: 5,
      trainability: 1,
      barking: 5,
      goodWithKids: 1,
    });
    expect(scoreBreed(worst, CALM_FAMILY_FLAT)).toBeGreaterThanOrEqual(0);
  });
});

describe("findMatches", () => {
  it("returns the requested number of matches, best first", () => {
    const matches = findMatches(CALM_FAMILY_FLAT, 5);

    expect(matches).toHaveLength(5);
    const scores = matches.map((match) => match.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
  });

  it("suggests small, child-friendly breeds for a calm family in a flat", () => {
    for (const { traits: match } of findMatches(CALM_FAMILY_FLAT)) {
      expect(getBreedSize(match)).toBe("small");
      expect(match.goodWithKids).toBeGreaterThanOrEqual(4);
    }
  });

  it("suggests high-energy breeds for an active owner", () => {
    for (const { traits: match } of findMatches(ACTIVE_EXPERIENCED)) {
      expect(match.energy).toBeGreaterThanOrEqual(4);
    }
  });

  it("puts the easier-going breed first when scores tie", () => {
    const [first] = findMatches(ACTIVE_EXPERIENCED, 1);
    expect(first.breed).toBe("Labrador Retriever");
  });

  it("only considers living breeds with trait data", () => {
    const matches = findMatches(CALM_FAMILY_FLAT, 10, [
      "Turnspit dog",
      "Africanis",
      "Beagle",
    ]);
    expect(matches.map((match) => match.breed)).toEqual(["Beagle"]);
    expect(matches[0].traits).toBe(getBreedTraits("Beagle"));
  });
});
