import breeds from "@/data/dog-breeds.json";
import traitsData from "@/data/breed-traits.json";

import { isExtinct } from "./breed-info";
import {
  BREED_GROUPS,
  RATING_KEYS,
  describeBreed,
  formatRange,
  getBreedSize,
  getBreedTraits,
} from "./breed-traits";

describe("getBreedTraits", () => {
  it("returns a breed's traits", () => {
    expect(getBreedTraits("Beagle")).toMatchObject({
      group: "hound",
      weightKg: [9, 11],
    });
  });

  it("returns undefined for a breed without trait data", () => {
    expect(getBreedTraits("Turnspit dog")).toBeUndefined();
  });
});

describe("getBreedSize", () => {
  it.each([
    [[2, 3], [20, 25], "small"],
    [[9, 11], [33, 41], "small"],
    [[10, 14], [40, 45], "medium"],
    [[20, 30], [50, 60], "medium"],
    [[25, 36], [54, 57], "large"],
    [[40, 54], [58, 72], "large"],
    [[45, 90], [72, 90], "giant"],
    [[41, 55], [71, 86], "giant"],
  ] as const)("classes %j kg, %j cm as %s", (weightKg, heightCm, size) => {
    expect(getBreedSize({ weightKg, heightCm })).toBe(size);
  });
});

describe("formatRange", () => {
  it("formats a range with an en dash", () => {
    expect(formatRange([9, 11], "kg")).toBe("9–11 kg");
  });

  it("shows one number when both ends are equal", () => {
    expect(formatRange([12, 12], "years")).toBe("12 years");
  });
});

describe("describeBreed", () => {
  it("combines size and group", () => {
    const beagle = getBreedTraits("Beagle");
    expect(beagle && describeBreed(beagle)).toBe("Small · Hound");
  });
});

describe("breed-traits.json", () => {
  const breedNames = new Set(breeds);
  const entries = Object.entries(traitsData);

  it("only describes living breeds from the breed list", () => {
    expect(
      entries.map(([name]) => name).filter((name) => !breedNames.has(name)),
    ).toEqual([]);
    expect(entries.map(([name]) => name).filter(isExtinct)).toEqual([]);
  });

  it.each(entries)("has valid traits for %s", (_name, traits) => {
    expect(BREED_GROUPS).toContain(traits.group);
    for (const range of [
      traits.weightKg,
      traits.heightCm,
      traits.lifespanYears,
    ]) {
      expect(range).toHaveLength(2);
      expect(range[0]).toBeGreaterThan(0);
      expect(range[0]).toBeLessThanOrEqual(range[1]);
    }
    for (const key of RATING_KEYS) {
      expect(Number.isInteger(traits[key])).toBe(true);
      expect(traits[key]).toBeGreaterThanOrEqual(1);
      expect(traits[key]).toBeLessThanOrEqual(5);
    }
  });
});
