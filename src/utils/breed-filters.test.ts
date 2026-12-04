import {
  NO_FILTERS,
  countActiveFilters,
  getEnergyLevel,
  matchesFilters,
  toggleValue,
  type BreedFilters,
} from "./breed-filters";

function filters(overrides: Partial<BreedFilters>): BreedFilters {
  return { ...NO_FILTERS, ...overrides };
}

describe("matchesFilters", () => {
  it("matches every breed when no filter is set", () => {
    expect(matchesFilters("Beagle", NO_FILTERS)).toBe(true);
    expect(matchesFilters("Turnspit dog", NO_FILTERS)).toBe(true);
  });

  it("filters by size", () => {
    const giant = filters({ sizes: ["giant"] });
    expect(matchesFilters("Great Dane", giant)).toBe(true);
    expect(matchesFilters("Beagle", giant)).toBe(false);
  });

  it("accepts any of several sizes", () => {
    const smallOrGiant = filters({ sizes: ["small", "giant"] });
    expect(matchesFilters("Beagle", smallOrGiant)).toBe(true);
    expect(matchesFilters("Great Dane", smallOrGiant)).toBe(true);
    expect(matchesFilters("Labrador Retriever", smallOrGiant)).toBe(false);
  });

  it("filters by energy level and group", () => {
    expect(matchesFilters("Bulldog", filters({ energy: ["low"] }))).toBe(true);
    expect(matchesFilters("Border Collie", filters({ energy: ["low"] }))).toBe(
      false,
    );
    expect(matchesFilters("Beagle", filters({ groups: ["hound"] }))).toBe(true);
    expect(matchesFilters("Beagle", filters({ groups: ["terrier"] }))).toBe(
      false,
    );
  });

  it("filters by how good a breed is with kids and other dogs", () => {
    expect(matchesFilters("Beagle", filters({ goodWithKids: true }))).toBe(
      true,
    );
    expect(matchesFilters("Chihuahua", filters({ goodWithKids: true }))).toBe(
      false,
    );
    expect(matchesFilters("Akita", filters({ goodWithDogs: true }))).toBe(
      false,
    );
  });

  it("leaves out breeds without trait data when a trait filter is set", () => {
    expect(matchesFilters("Africanis", filters({ sizes: ["medium"] }))).toBe(
      false,
    );
  });

  it("can hide extinct breeds", () => {
    const hideExtinct = filters({ hideExtinct: true });
    expect(matchesFilters("Turnspit dog", hideExtinct)).toBe(false);
    expect(matchesFilters("Africanis", hideExtinct)).toBe(true);
  });
});

describe("getEnergyLevel", () => {
  it.each([
    [1, "low"],
    [2, "low"],
    [3, "moderate"],
    [4, "high"],
    [5, "high"],
  ])("maps %i to %s", (rating, level) => {
    expect(getEnergyLevel(rating)).toBe(level);
  });
});

describe("countActiveFilters", () => {
  it("counts each filter section in use once", () => {
    expect(countActiveFilters(NO_FILTERS)).toBe(0);
    expect(
      countActiveFilters(
        filters({ sizes: ["small", "medium"], hideExtinct: true }),
      ),
    ).toBe(2);
  });
});

describe("toggleValue", () => {
  it("adds a missing value and removes a present one", () => {
    expect(toggleValue(["a"], "b")).toEqual(["a", "b"]);
    expect(toggleValue(["a", "b"], "a")).toEqual(["b"]);
  });
});
