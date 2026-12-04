import { getDailyIndex } from "./daily-index";

describe("getDailyIndex", () => {
  it("stays the same throughout a day", () => {
    const morning = new Date(2026, 11, 4, 0, 5);
    const night = new Date(2026, 11, 4, 23, 55);

    expect(getDailyIndex(15, morning)).toBe(getDailyIndex(15, night));
  });

  it("moves to the next item the next day and wraps around", () => {
    const today = getDailyIndex(15, new Date(2026, 11, 4));
    const tomorrow = getDailyIndex(15, new Date(2026, 11, 5));

    expect(tomorrow).toBe((today + 1) % 15);
  });

  it("is always a valid index", () => {
    for (let day = 1; day <= 31; day++) {
      const index = getDailyIndex(7, new Date(2026, 0, day));
      expect(index).toBeGreaterThanOrEqual(0);
      expect(index).toBeLessThan(7);
    }
  });

  it("is 0 for an empty list", () => {
    expect(getDailyIndex(0)).toBe(0);
  });
});
