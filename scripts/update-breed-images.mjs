/**
 * Regenerates src/data/breed-images.json: the URL of each breed's Wikipedia
 * lead image as a 330px Wikimedia thumbnail. The app resizes the URL to the
 * standard width it needs, so the breed list shows photos without calling the
 * Wikipedia API.
 *
 * Usage: node scripts/update-breed-images.mjs
 */
import { readFile, writeFile } from "node:fs/promises";

const DATA_DIR = new URL("../src/data/", import.meta.url);
const API_URL = "https://en.wikipedia.org/w/api.php";
const BATCH_SIZE = 50;

const readJson = async (name) =>
  JSON.parse(await readFile(new URL(name, DATA_DIR), "utf8"));

const breeds = await readJson("dog-breeds.json");
const titleOverrides = await readJson("wikipedia-titles.json");
const titleOf = (breed) => titleOverrides[breed] ?? breed;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function query(titles) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    redirects: "1",
    prop: "pageimages",
    piprop: "thumbnail",
    pithumbsize: "330",
    pilimit: String(BATCH_SIZE),
    titles: titles.join("|"),
  });
  for (let attempt = 0; attempt < 5; attempt++) {
    const response = await fetch(`${API_URL}?${params}`, {
      headers: { "User-Agent": "Doggopedia/1.0 (educational project)" },
    });
    if (response.status === 429) {
      await sleep((Number(response.headers.get("retry-after")) || 10) * 1000);
      continue;
    }
    if (!response.ok) {
      throw new Error(
        `Wikipedia request failed with status ${response.status}`,
      );
    }
    return (await response.json()).query;
  }
  throw new Error("Wikipedia kept rate-limiting the request");
}

const images = {};
for (let start = 0; start < breeds.length; start += BATCH_SIZE) {
  const batch = breeds.slice(start, start + BATCH_SIZE);
  const result = await query(batch.map(titleOf));

  // Follow the API's title normalisation and redirects back to each breed.
  const resolved = new Map(batch.map((breed) => [breed, titleOf(breed)]));
  for (const { from, to } of [
    ...(result.normalized ?? []),
    ...(result.redirects ?? []),
  ]) {
    for (const [breed, title] of resolved) {
      if (title === from) resolved.set(breed, to);
    }
  }

  const pages = new Map(result.pages.map((page) => [page.title, page]));
  for (const breed of batch) {
    const source = pages.get(resolved.get(breed))?.thumbnail?.source;
    // Drop the tracking parameters Wikipedia adds to API image URLs.
    if (source) images[breed] = source.split("?")[0];
  }
  await sleep(1000);
}

await writeFile(
  new URL("breed-images.json", DATA_DIR),
  `${JSON.stringify(images, null, 2)}\n`,
);
console.log(
  `Saved images for ${Object.keys(images).length} of ${breeds.length} breeds.`,
);
