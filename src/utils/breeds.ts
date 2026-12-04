export interface BreedSection {
  /** Index letter, e.g. "A". */
  title: string;
  data: string[];
}

const COMBINING_MARKS = /[̀-ͯ]/g;

/** Lower-cases and strips accents so "Español" matches "espanol". */
export function normalizeForSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(COMBINING_MARKS, "")
    .toLowerCase()
    .trim();
}

export function compareBreeds(a: string, b: string): number {
  return a.localeCompare(b, "en", { sensitivity: "base" });
}

/** Returns the breeds whose name contains `query`, ignoring case and accents. */
export function filterBreeds(
  breeds: readonly string[],
  query: string,
): string[] {
  const normalizedQuery = normalizeForSearch(query);
  if (!normalizedQuery) {
    return [...breeds];
  }

  return breeds.filter((breed) =>
    normalizeForSearch(breed).includes(normalizedQuery),
  );
}

/** Index letter for a breed, e.g. "Šarplaninac" → "S". */
export function getIndexLetter(breed: string): string {
  const letter = normalizeForSearch(breed.charAt(0)).toUpperCase();
  return /^[A-Z]$/.test(letter) ? letter : "#";
}

/** Groups breeds into alphabetical sections, sorted within each section. */
export function groupBreedsByLetter(breeds: readonly string[]): BreedSection[] {
  const groups = new Map<string, string[]>();

  for (const breed of [...breeds].sort(compareBreeds)) {
    const letter = getIndexLetter(breed);
    const group = groups.get(letter);
    if (group) {
      group.push(breed);
    } else {
      groups.set(letter, [breed]);
    }
  }

  return [...groups.keys()]
    .sort((a, b) => a.localeCompare(b))
    .map((title) => ({ title, data: groups.get(title) ?? [] }));
}
