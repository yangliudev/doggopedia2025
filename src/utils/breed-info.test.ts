import breeds from "@/data/dog-breeds.json";
import extinctBreeds from "@/data/extinct-breeds.json";
import wikipediaTitles from "@/data/wikipedia-titles.json";

import { getWikipediaTitle, isExtinct } from "./breed-info";

describe("getWikipediaTitle", () => {
  it("uses the breed name when it is the article title", () => {
    expect(getWikipediaTitle("Beagle")).toBe("Beagle");
  });

  it("uses the override when the name alone is ambiguous", () => {
    expect(getWikipediaTitle("Boxer")).toBe("Boxer (dog breed)");
    expect(getWikipediaTitle("Saint Bernard")).toBe("St. Bernard (dog breed)");
  });
});

describe("isExtinct", () => {
  it("is true for extinct breeds", () => {
    expect(isExtinct("Turnspit dog")).toBe(true);
    expect(isExtinct("Saint John's water dog")).toBe(true);
  });

  it("is false for living breeds, including ones that were bred back", () => {
    expect(isExtinct("Beagle")).toBe(false);
    expect(isExtinct("Rastreador Brasileiro")).toBe(false);
  });
});

describe("breed data files", () => {
  const breedNames = new Set(breeds);

  it("only lists title overrides for breeds in the breed list", () => {
    expect(
      Object.keys(wikipediaTitles).filter((name) => !breedNames.has(name)),
    ).toEqual([]);
  });

  it("only lists extinct breeds that are in the breed list, once each", () => {
    expect(extinctBreeds.filter((name) => !breedNames.has(name))).toEqual([]);
    expect(new Set(extinctBreeds).size).toBe(extinctBreeds.length);
  });
});
