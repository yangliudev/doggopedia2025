import breedImages from "@/data/breed-images.json";
import breeds from "@/data/dog-breeds.json";

import { getBreedImageUrl } from "./breed-images";

describe("getBreedImageUrl", () => {
  it("returns the breed's photo at a standard thumbnail width", () => {
    expect(getBreedImageUrl("Afghan Hound", 144)).toMatch(
      /^https:\/\/\w+\.wikimedia\.org\/.+\/250px-[^/]+$/,
    );
  });

  it("returns null for a breed without a photo", () => {
    expect(getBreedImageUrl("Not a breed", 144)).toBeNull();
  });
});

describe("breed-images.json", () => {
  const entries = Object.entries(breedImages);

  it("only lists breeds from the breed list", () => {
    const breedNames = new Set(breeds);
    expect(
      entries.map(([name]) => name).filter((name) => !breedNames.has(name)),
    ).toEqual([]);
  });

  it("only has Wikimedia image URLs without tracking parameters", () => {
    for (const [, url] of entries) {
      expect(url).toMatch(/^https:\/\/(thumb|upload)\.wikimedia\.org\/[^?]+$/);
    }
  });
});
