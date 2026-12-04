import { act, renderHook } from "@testing-library/react-native";

import { useCarousel } from "./use-carousel";

describe("useCarousel", () => {
  it("starts at the first item", () => {
    const { result } = renderHook(() => useCarousel(3));
    expect(result.current.index).toBe(0);
  });

  it("moves forward and wraps from the last item to the first", () => {
    const { result } = renderHook(() => useCarousel(3));

    act(() => result.current.next());
    expect(result.current.index).toBe(1);

    act(() => result.current.next());
    act(() => result.current.next());
    expect(result.current.index).toBe(0);
  });

  it("moves backward and wraps from the first item to the last", () => {
    const { result } = renderHook(() => useCarousel(3));

    act(() => result.current.prev());
    expect(result.current.index).toBe(2);

    act(() => result.current.prev());
    expect(result.current.index).toBe(1);
  });

  it("stays in range when the item count shrinks", () => {
    const { result, rerender } = renderHook(
      ({ length }: { length: number }) => useCarousel(length),
      { initialProps: { length: 5 } },
    );

    act(() => result.current.prev());
    expect(result.current.index).toBe(4);

    rerender({ length: 2 });
    expect(result.current.index).toBe(1);
  });

  it("is safe with no items", () => {
    const { result } = renderHook(() => useCarousel(0));

    act(() => result.current.next());
    act(() => result.current.prev());
    expect(result.current.index).toBe(0);
  });
});
