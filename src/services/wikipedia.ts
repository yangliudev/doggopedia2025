/**
 * Client for the Wikipedia (MediaWiki) API and Wikimedia images.
 *
 * One request per breed returns both the plain-text intro and the lead image.
 * Results are cached in memory for the app session, so revisiting a breed or
 * the Favorites tab doesn't refetch. Concurrent requests for the same title
 * share one network call.
 */

const WIKIPEDIA_API_URL = "https://en.wikipedia.org/w/api.php";
const WIKIPEDIA_ARTICLE_URL = "https://en.wikipedia.org/wiki/";
const USER_AGENT = "Doggopedia/1.0 (educational project)";
const THUMBNAIL_SIZE = 500;

export interface BreedSummary {
  /** Title of the resolved article (after following redirects). */
  title: string;
  /** Plain-text introduction of the article; empty when none exists. */
  extract: string;
  /** Wikimedia URL of the article's lead image, if any. */
  thumbnailUrl: string | null;
}

interface WikipediaPage {
  title?: string;
  extract?: string;
  missing?: boolean;
  thumbnail?: { source?: string };
}

interface WikipediaQueryResponse {
  query?: { pages?: WikipediaPage[] };
}

const summaryCache = new Map<string, Promise<BreedSummary>>();

export function buildBreedSummaryUrl(title: string): string {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    prop: "extracts|pageimages",
    exintro: "1",
    explaintext: "1",
    redirects: "1",
    pithumbsize: String(THUMBNAIL_SIZE),
    origin: "*",
    titles: title,
  });
  return `${WIKIPEDIA_API_URL}?${params.toString()}`;
}

export function parseBreedSummary(
  requestedTitle: string,
  response: WikipediaQueryResponse,
): BreedSummary {
  const page = response.query?.pages?.[0];

  return {
    title: page?.title ?? requestedTitle,
    extract: page?.extract?.trim() ?? "",
    thumbnailUrl: page?.thumbnail?.source ?? null,
  };
}

async function requestBreedSummary(title: string): Promise<BreedSummary> {
  const response = await fetch(buildBreedSummaryUrl(title), {
    headers: { "User-Agent": USER_AGENT },
  });

  if (!response.ok) {
    throw new Error(`Wikipedia request failed with status ${response.status}`);
  }

  return parseBreedSummary(
    title,
    (await response.json()) as WikipediaQueryResponse,
  );
}

/** Fetches (or returns the cached) intro text and lead image for a breed. */
export function fetchBreedSummary(title: string): Promise<BreedSummary> {
  const cached = summaryCache.get(title);
  if (cached) {
    return cached;
  }

  const request = requestBreedSummary(title).catch((error: unknown) => {
    // Don't cache failures, so a later visit can retry.
    summaryCache.delete(title);
    throw error;
  });

  summaryCache.set(title, request);
  return request;
}

export function clearBreedSummaryCache(): void {
  summaryCache.clear();
}

/**
 * Widths Wikimedia pre-renders thumbnails at. It refuses other widths, so
 * image URLs must use one of these.
 */
export const THUMBNAIL_WIDTHS = [120, 250, 330, 500] as const;

/**
 * Resizes a Wikimedia thumbnail URL to the smallest standard width that is at
 * least `minWidth` pixels (500 at most), and drops tracking parameters.
 * Full-size images, which have no width in their URL, are left as they are.
 */
export function sizeThumbnailUrl(url: string, minWidth: number): string {
  const [base] = url.split("?");
  if (!base.includes("/thumb/")) {
    return base;
  }
  const width =
    THUMBNAIL_WIDTHS.find((step) => step >= minWidth) ??
    THUMBNAIL_WIDTHS[THUMBNAIL_WIDTHS.length - 1];
  return base.replace(/\/\d+px-([^/]+)$/, `/${width}px-$1`);
}

/**
 * `expo-image` source for a Wikimedia image. Wikimedia refuses image requests
 * from generic HTTP-library user agents, so every request names the app.
 */
export function wikimediaImageSource(uri: string) {
  return { uri, headers: { "User-Agent": USER_AGENT } };
}

export function getWikipediaArticleUrl(title: string): string {
  return `${WIKIPEDIA_ARTICLE_URL}${encodeURIComponent(title.replace(/ /g, "_"))}`;
}
