/**
 * Per-breed facts that don't come from Wikipedia at runtime.
 *
 * - `wikipedia-titles.json` maps a breed to its Wikipedia article when the
 *   breed's name alone leads to a disambiguation page or no article
 *   (e.g. "Boxer" → "Boxer (dog breed)").
 * - `extinct-breeds.json` lists the breeds on Wikipedia's "List of extinct dog
 *   breeds" (checked December 2026). Rastreador Brasileiro is left out on
 *   purpose: it went extinct in 1973 but has since been bred back.
 */
import extinctBreeds from "@/data/extinct-breeds.json";
import wikipediaTitles from "@/data/wikipedia-titles.json";

const EXTINCT_BREEDS: ReadonlySet<string> = new Set(extinctBreeds);
const WIKIPEDIA_TITLES: Readonly<Record<string, string>> = wikipediaTitles;

/** Title of the breed's Wikipedia article. Usually the breed's own name. */
export function getWikipediaTitle(breed: string): string {
  return WIKIPEDIA_TITLES[breed] ?? breed;
}

export function isExtinct(breed: string): boolean {
  return EXTINCT_BREEDS.has(breed);
}
