import breeds from "@/data/dog-breeds.json";

import {
  filterBreeds,
  getIndexLetter,
  groupBreedsByLetter,
  normalizeForSearch,
} from "./breeds";

describe("normalizeForSearch", () => {
  it("lower-cases, trims and strips accents", () => {
    expect(normalizeForSearch("  Bichon Frisé ")).toBe("bichon frise");
    expect(normalizeForSearch("Bắc Hà dog")).toBe("bac ha dog");
  });
});

describe("filterBreeds", () => {
  const sample = [
    "Alano Español",
    "Beagle",
    "English Toy Terrier (Black & Tan)",
    "Golden Retriever",
  ];

  it("returns every breed for an empty or whitespace-only query", () => {
    expect(filterBreeds(sample, "")).toEqual(sample);
    expect(filterBreeds(sample, "   ")).toEqual(sample);
  });

  it("matches case-insensitively anywhere in the name", () => {
    expect(filterBreeds(sample, "RETRIEVER")).toEqual(["Golden Retriever"]);
    expect(filterBreeds(sample, "eag")).toEqual(["Beagle"]);
  });

  it("ignores accents in both the query and the breed name", () => {
    expect(filterBreeds(sample, "espanol")).toEqual(["Alano Español"]);
    expect(filterBreeds(sample, "Español")).toEqual(["Alano Español"]);
  });

  it("matches names containing special characters", () => {
    expect(filterBreeds(sample, "black & tan")).toEqual([
      "English Toy Terrier (Black & Tan)",
    ]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterBreeds(sample, "zzz")).toEqual([]);
  });

  it("does not mutate the input", () => {
    const input = [...sample];
    filterBreeds(input, "");
    expect(input).toEqual(sample);
  });
});

describe("getIndexLetter", () => {
  it("uses the upper-case base letter", () => {
    expect(getIndexLetter("beagle")).toBe("B");
    expect(getIndexLetter("Šarplaninac")).toBe("S");
  });

  it("falls back to # for non-letters", () => {
    expect(getIndexLetter("1st Dog")).toBe("#");
  });
});

describe("groupBreedsByLetter", () => {
  it("groups breeds into sorted sections, sorted within each section", () => {
    expect(
      groupBreedsByLetter(["Pug", "Šarplaninac", "Beagle", "Saluki", "Boxer"]),
    ).toEqual([
      { title: "B", data: ["Beagle", "Boxer"] },
      { title: "P", data: ["Pug"] },
      { title: "S", data: ["Saluki", "Šarplaninac"] },
    ]);
  });

  it("returns no sections for an empty list", () => {
    expect(groupBreedsByLetter([])).toEqual([]);
  });
});

describe("bundled breed data", () => {
  it("contains 574 unique, trimmed, non-empty names", () => {
    expect(breeds).toHaveLength(574);
    expect(new Set(breeds).size).toBe(breeds.length);
    for (const breed of breeds) {
      expect(breed).toBe(breed.trim());
      expect(breed.length).toBeGreaterThan(0);
    }
  });

  it("keeps every breed when grouped", () => {
    const sections = groupBreedsByLetter(breeds);
    const total = sections.reduce(
      (sum, section) => sum + section.data.length,
      0,
    );
    expect(total).toBe(breeds.length);
    expect(sections.map((section) => section.title)).not.toContain("Š");
  });
});
