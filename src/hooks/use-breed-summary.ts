import { useEffect, useState } from "react";

import { fetchBreedSummary, type BreedSummary } from "@/services/wikipedia";

export type BreedSummaryState =
  | { status: "loading"; data: null }
  | { status: "success"; data: BreedSummary }
  | { status: "error"; data: null };

type Result = { title: string; state: BreedSummaryState };

const LOADING: BreedSummaryState = { status: "loading", data: null };

/**
 * Loads a breed's Wikipedia summary. Results for a previous `title` are
 * ignored once the title changes or the component unmounts.
 */
export function useBreedSummary(title: string): BreedSummaryState {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let isActive = true;

    fetchBreedSummary(title).then(
      (data) => {
        if (isActive) {
          setResult({ title, state: { status: "success", data } });
        }
      },
      (error: unknown) => {
        console.warn(`Failed to load Wikipedia summary for "${title}"`, error);
        if (isActive) {
          setResult({ title, state: { status: "error", data: null } });
        }
      },
    );

    return () => {
      isActive = false;
    };
  }, [title]);

  return result?.title === title ? result.state : LOADING;
}
