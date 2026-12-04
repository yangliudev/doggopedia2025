import {
  buildBreedSummaryUrl,
  clearBreedSummaryCache,
  fetchBreedSummary,
  getWikipediaArticleUrl,
  sizeThumbnailUrl,
  wikimediaImageSource,
} from "./wikipedia";

const mockFetch = jest.fn();

function jsonResponse(body: unknown, { ok = true, status = 200 } = {}) {
  return { ok, status, json: () => Promise.resolve(body) };
}

function pageResponse(page: Record<string, unknown>) {
  return jsonResponse({ query: { pages: [page] } });
}

beforeEach(() => {
  mockFetch.mockReset();
  globalThis.fetch = mockFetch as unknown as typeof fetch;
  clearBreedSummaryCache();
});

describe("buildBreedSummaryUrl", () => {
  it("URL-encodes titles containing & and accents", () => {
    const title = "English Toy Terrier (Black & Tan)";
    const url = buildBreedSummaryUrl(title);

    expect(url).not.toContain("& Tan");
    expect(new URL(url).searchParams.get("titles")).toBe(title);
    expect(
      new URL(buildBreedSummaryUrl("Alano Español")).searchParams.get("titles"),
    ).toBe("Alano Español");
  });

  it("requests the intro and lead image in one call and follows redirects", () => {
    const params = new URL(buildBreedSummaryUrl("Beagle")).searchParams;

    expect(params.get("prop")).toBe("extracts|pageimages");
    expect(params.get("redirects")).toBe("1");
    expect(params.get("exintro")).toBe("1");
    expect(params.get("explaintext")).toBe("1");
    expect(params.get("origin")).toBe("*");
  });
});

describe("fetchBreedSummary", () => {
  it("parses the extract and thumbnail", async () => {
    mockFetch.mockResolvedValueOnce(
      pageResponse({
        title: "Beagle",
        extract: "  The beagle is a breed of small scent hound.  ",
        thumbnail: { source: "https://upload.wikimedia.org/beagle.jpg" },
      }),
    );

    await expect(fetchBreedSummary("Beagle")).resolves.toEqual({
      title: "Beagle",
      extract: "The beagle is a breed of small scent hound.",
      thumbnailUrl: "https://upload.wikimedia.org/beagle.jpg",
    });
    expect(mockFetch).toHaveBeenCalledWith(
      buildBreedSummaryUrl("Beagle"),
      expect.objectContaining({ headers: expect.any(Object) }),
    );
  });

  it("returns the resolved title after a redirect", async () => {
    mockFetch.mockResolvedValueOnce(
      pageResponse({ title: "Alaskan Malamute", extract: "Text" }),
    );

    const summary = await fetchBreedSummary("Malamute");
    expect(summary.title).toBe("Alaskan Malamute");
  });

  it("returns an empty extract and no image for a missing page", async () => {
    mockFetch.mockResolvedValueOnce(
      pageResponse({ title: "Unknown Dog", missing: true }),
    );

    await expect(fetchBreedSummary("Unknown Dog")).resolves.toEqual({
      title: "Unknown Dog",
      extract: "",
      thumbnailUrl: null,
    });
  });

  it("handles a response without pages", async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse({}));

    await expect(fetchBreedSummary("Beagle")).resolves.toEqual({
      title: "Beagle",
      extract: "",
      thumbnailUrl: null,
    });
  });

  it("rejects when the HTTP request fails", async () => {
    mockFetch.mockResolvedValueOnce(
      jsonResponse({}, { ok: false, status: 503 }),
    );

    await expect(fetchBreedSummary("Beagle")).rejects.toThrow("503");
  });

  it("caches results so a title is only fetched once", async () => {
    mockFetch.mockResolvedValue(
      pageResponse({ title: "Beagle", extract: "Text" }),
    );

    const [first, second] = await Promise.all([
      fetchBreedSummary("Beagle"),
      fetchBreedSummary("Beagle"),
    ]);
    const third = await fetchBreedSummary("Beagle");

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(second).toBe(first);
    expect(third).toBe(first);
  });

  it("does not cache failures, so the next call retries", async () => {
    mockFetch
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce(
        pageResponse({ title: "Beagle", extract: "Text" }),
      );

    await expect(fetchBreedSummary("Beagle")).rejects.toThrow("offline");
    await expect(fetchBreedSummary("Beagle")).resolves.toMatchObject({
      extract: "Text",
    });
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });
});

describe("sizeThumbnailUrl", () => {
  const thumbnail =
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Kelpie.jpg/330px-Kelpie.jpg?utm_source=en.wikipedia.org";

  it("picks the smallest standard width that is wide enough", () => {
    expect(sizeThumbnailUrl(thumbnail, 100)).toBe(
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Kelpie.jpg/120px-Kelpie.jpg",
    );
    expect(sizeThumbnailUrl(thumbnail, 251)).toBe(
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Kelpie.jpg/330px-Kelpie.jpg",
    );
  });

  it("caps the width at 500 pixels", () => {
    expect(sizeThumbnailUrl(thumbnail, 2000)).toMatch(/\/500px-Kelpie\.jpg$/);
  });

  it("leaves full-size images unchanged apart from tracking parameters", () => {
    expect(
      sizeThumbnailUrl(
        "https://upload.wikimedia.org/wikipedia/commons/a/ab/Small%C3%A9.png?utm_source=x",
        250,
      ),
    ).toBe(
      "https://upload.wikimedia.org/wikipedia/commons/a/ab/Small%C3%A9.png",
    );
  });
});

describe("wikimediaImageSource", () => {
  it("names the app in the User-Agent header", () => {
    expect(wikimediaImageSource("https://example.org/dog.jpg")).toEqual({
      uri: "https://example.org/dog.jpg",
      headers: { "User-Agent": expect.stringMatching(/^Doggopedia\//) },
    });
  });
});

describe("getWikipediaArticleUrl", () => {
  it("builds an encoded article URL", () => {
    expect(getWikipediaArticleUrl("English Toy Terrier (Black & Tan)")).toBe(
      "https://en.wikipedia.org/wiki/English_Toy_Terrier_(Black_%26_Tan)",
    );
  });
});
