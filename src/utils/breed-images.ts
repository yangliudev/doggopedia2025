/**
 * Lead images for the breed list, bundled in `breed-images.json` so the list
 * needs no API calls. Each value is a Wikimedia thumbnail URL. Regenerate the
 * file with `node scripts/update-breed-images.mjs`.
 */
import breedImages from "@/data/breed-images.json";
import { sizeThumbnailUrl } from "@/services/wikipedia";

const IMAGES: Readonly<Record<string, string>> = breedImages;

/**
 * The breed's photo at the smallest standard thumbnail width of at least
 * `minWidth` pixels, or null if it has no photo.
 */
export function getBreedImageUrl(
  breed: string,
  minWidth: number,
): string | null {
  const url = IMAGES[breed];
  return url ? sizeThumbnailUrl(url, minWidth) : null;
}
