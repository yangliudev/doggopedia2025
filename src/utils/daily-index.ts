const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Index into a list of `length` items that changes once a day and cycles
 * through every item, e.g. for a "fact of the day".
 */
export function getDailyIndex(length: number, date = new Date()): number {
  if (length <= 0) {
    return 0;
  }
  const localMidnight = Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  return Math.floor(localMidnight / DAY_MS) % length;
}
