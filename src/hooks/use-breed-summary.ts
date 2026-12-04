import { useEffect, useState } from "react";

import { fetchBreedSummary, type BreedSummary } from "@/services/wikipedia";
import { getWikipediaTitle } from "@/utils/breed-info";

export type BreedSummaryState =
  | { status: "loading"; data: null }
  | { status: "success"; data: BreedSummary }
  | { status: "error"; data: null };

type Result = { breed: string; state: BreedSummaryState };

const LOADING: BreedSummaryState = { status: "loading", data: null };

/**
 * Loads the Wikipedia summary for a breed. Results for a previous `breed` are
 * ignored once the breed changes or the component unmounts.
 */
export function useBreedSummary(breed: string): BreedSummaryState {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let isActive = true;

    fetchBreedSummary(getWikipediaTitle(breed)).then(
      (data) => {
        if (isActive) {
          setResult({ breed, state: { status: "success", data } });
        }
      },
      (error: unknown) => {
        console.warn(`Failed to load Wikipedia summary for "${breed}"`, error);
        if (isActive) {
          setResult({ breed, state: { status: "error", data: null } });
        }
      },
    );

    return () => {
      isActive = false;
    };
  }, [breed]);

  return result?.breed === breed ? result.state : LOADING;
}
