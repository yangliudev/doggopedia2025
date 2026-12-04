import { act, renderHook, waitFor } from "@testing-library/react-native";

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
    const request = deferred<BreedSummary>();
    mockFetchBreedSummary.mockReturnValueOnce(request.promise);

    const { result } = await renderHook(() => useBreedSummary("Beagle"));
    expect(result.current).toEqual({ status: "loading", data: null });

    await act(async () => request.resolve(summary("Beagle")));
    expect(result.current).toEqual({
      status: "success",
      data: summary("Beagle"),
    });
    expect(mockFetchBreedSummary).toHaveBeenCalledWith("Beagle");
  });

  it("looks up breeds whose article has a different title", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce(summary("Boxer (dog breed)"));

    await renderHook(() => useBreedSummary("Boxer"));

    expect(mockFetchBreedSummary).toHaveBeenCalledWith("Boxer (dog breed)");
  });

  it("reports an error when the request fails", async () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    mockFetchBreedSummary.mockRejectedValueOnce(new Error("offline"));

    const { result } = await renderHook(() => useBreedSummary("Beagle"));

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

    const { result, rerender } = await renderHook(
      ({ title }: { title: string }) => useBreedSummary(title),
      { initialProps: { title: "Beagle" } },
    );

    await rerender({ title: "Pug" });
    await act(async () => first.resolve(summary("Beagle")));
    expect(result.current.status).toBe("loading");

    await act(async () => second.resolve(summary("Pug")));
    expect(result.current.data).toEqual(summary("Pug"));
  });
});
