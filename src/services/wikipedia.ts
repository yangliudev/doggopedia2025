/**
 * Client for the Wikipedia (MediaWiki) API.
 *
 * One request per breed returns both the plain-text intro and the lead image.
 * Results are cached in memory for the app session, so revisiting a breed or
 * the Favorites tab doesn't refetch. Concurrent requests for the same title
 * share one network call.
 */

const WIKIPEDIA_API_URL = "https://en.wikipedia.org/w/api.php";
const WIKIPEDIA_ARTICLE_URL = "https://en.wikipedia.org/wiki/";
const COMMONS_FILE_PATH_URL =
  "https://commons.wikimedia.org/wiki/Special:FilePath/";
const IMAGE_PROXY_URL = "https://wsrv.nl/";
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

export interface ImageSize {
  width: number;
  height: number;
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
 * Extracts the Commons file name from an `upload.wikimedia.org` URL, e.g.
 * `.../commons/thumb/a/ab/Foo.jpg/500px-Foo.jpg` → `Foo.jpg`.
 */
function getCommonsFileName(imageUrl: string): string | null {
  const thumbnail = imageUrl.match(/\/thumb\/[^/]+\/[^/]+\/([^/]+)\/[^/]+$/);
  if (thumbnail) {
    return thumbnail[1];
  }

  const original = imageUrl.match(/upload\.wikimedia\.org\/.+\/([^/]+)$/);
  return original ? original[1] : null;
}

/**
 * Returns a URL for the image through the wsrv.nl proxy, which resizes and
 * converts it to WebP. Wikimedia blocks many app hotlink requests, so the
 * proxy also makes images load reliably. Non-Wikimedia URLs are returned
 * unchanged.
 */
export function toProxiedImageUrl(
  imageUrl: string,
  { width, height }: ImageSize,
): string {
  const fileName = getCommonsFileName(imageUrl);
  if (!fileName) {
    return imageUrl;
  }

  const params = new URLSearchParams({
    url: `${COMMONS_FILE_PATH_URL}${fileName}`,
    w: String(width),
    h: String(height),
    fit: "cover",
    output: "webp",
  });
  return `${IMAGE_PROXY_URL}?${params.toString()}`;
}

export function getWikipediaArticleUrl(title: string): string {
  return `${WIKIPEDIA_ARTICLE_URL}${encodeURIComponent(title.replace(/ /g, "_"))}`;
}
