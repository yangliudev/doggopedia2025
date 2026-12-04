import { useCallback, useState } from "react";

export interface Carousel {
  index: number;
  next: () => void;
  prev: () => void;
}

/** Index state for a carousel of `length` items that wraps at both ends. */
export function useCarousel(length: number, initialIndex = 0): Carousel {
  const [index, setIndex] = useState(initialIndex);

  const next = useCallback(() => {
    setIndex((current) => (length > 0 ? (current + 1) % length : 0));
  }, [length]);

  const prev = useCallback(() => {
    setIndex((current) => (length > 0 ? (current - 1 + length) % length : 0));
  }, [length]);

  return { index: length > 0 ? Math.min(index, length - 1) : 0, next, prev };
}
