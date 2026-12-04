import { renderHook, waitFor } from "@testing-library/react-native";

import { fetchBreedSummary, type BreedSummary } from "@/services/wikipedia";

import { useBreedSummary } from "./use-breed-summary";

jest.mock("@/services/wikipedia", () => ({
  fetchBreedSummary: jest.fn(),
}));

const mockFetchBreedSummary = jest.mocked(fetchBreedSummary);

function summary(title: string): BreedSummary {
  return { title, extract: `${title} intro`, thumbnailUrl: null };
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe("useBreedSummary", () => {
  beforeEach(() => {
    mockFetchBreedSummary.mockReset();
  });

  it("is loading first, then returns the summary", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce(summary("Beagle"));

    const { result } = renderHook(() => useBreedSummary("Beagle"));
    expect(result.current).toEqual({ status: "loading", data: null });

    await waitFor(() =>
      expect(result.current).toEqual({
        status: "success",
        data: summary("Beagle"),
      }),
    );
    expect(mockFetchBreedSummary).toHaveBeenCalledWith("Beagle");
  });

  it("reports an error when the request fails", async () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    mockFetchBreedSummary.mockRejectedValueOnce(new Error("offline"));

    const { result } = renderHook(() => useBreedSummary("Beagle"));

    await waitFor(() =>
      expect(result.current).toEqual({ status: "error", data: null }),
    );
    warn.mockRestore();
  });

  it("ignores a late result for a previous title", async () => {
    const first = deferred<BreedSummary>();
    const second = deferred<BreedSummary>();
    mockFetchBreedSummary
      .mockReturnValueOnce(first.promise)
      .mockReturnValueOnce(second.promise);

    const { result, rerender } = renderHook(
      ({ title }: { title: string }) => useBreedSummary(title),
      { initialProps: { title: "Beagle" } },
    );

    rerender({ title: "Pug" });
    first.resolve(summary("Beagle"));
    await Promise.resolve();
    expect(result.current.status).toBe("loading");

    second.resolve(summary("Pug"));
    await waitFor(() => expect(result.current.data).toEqual(summary("Pug")));
  });
});
