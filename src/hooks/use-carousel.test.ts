import { act, renderHook } from "@testing-library/react-native";

import { useCarousel } from "./use-carousel";

describe("useCarousel", () => {
  it("starts at the first item", async () => {
    const { result } = await renderHook(() => useCarousel(3));
    expect(result.current.index).toBe(0);
  });

  it("can start at another item", async () => {
    const { result } = await renderHook(() => useCarousel(3, 2));
    expect(result.current.index).toBe(2);

    await act(() => result.current.next());
    expect(result.current.index).toBe(0);
  });

  it("moves forward and wraps from the last item to the first", async () => {
    const { result } = await renderHook(() => useCarousel(3));

    await act(() => result.current.next());
    expect(result.current.index).toBe(1);

    await act(() => result.current.next());
    await act(() => result.current.next());
    expect(result.current.index).toBe(0);
  });

  it("moves backward and wraps from the first item to the last", async () => {
    const { result } = await renderHook(() => useCarousel(3));

    await act(() => result.current.prev());
    expect(result.current.index).toBe(2);

    await act(() => result.current.prev());
    expect(result.current.index).toBe(1);
  });

  it("stays in range when the item count shrinks", async () => {
    const { result, rerender } = await renderHook(
      ({ length }: { length: number }) => useCarousel(length),
      { initialProps: { length: 5 } },
    );

    await act(() => result.current.prev());
    expect(result.current.index).toBe(4);

    await rerender({ length: 2 });
    expect(result.current.index).toBe(1);
  });

  it("is safe with no items", async () => {
    const { result } = await renderHook(() => useCarousel(0));

    await act(() => result.current.next());
    await act(() => result.current.prev());
    expect(result.current.index).toBe(0);
  });
});
