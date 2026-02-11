import { renderHook, act } from "@testing-library/react";
import useDebounce from "../hooks/useDebounce";

jest.useFakeTimers();

describe("useDebounce hook", () => {
  it("returns the initial value immediately", () => {
    const { result } = renderHook(() => useDebounce("hello", 500));
    expect(result.current).toBe("hello");
  });

  it("updates the value after the debounce delay", () => {
    let value = "start";
    const { result, rerender } = renderHook(() => useDebounce(value, 500));

    expect(result.current).toBe("start");

    value = "updated";
    rerender();

    expect(result.current).toBe("start");

    act(() => {
      jest.advanceTimersByTime(499);
    });
    expect(result.current).toBe("start");

    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe("updated");
  });

  it("clears previous timer on rapid changes", () => {
    let value = "first";
    const { result, rerender } = renderHook(() => useDebounce(value, 500));

    value = "second";
    rerender();

    value = "third";
    rerender();

    act(() => {
      jest.advanceTimersByTime(500);
    });
    expect(result.current).toBe("third");
  });
});
