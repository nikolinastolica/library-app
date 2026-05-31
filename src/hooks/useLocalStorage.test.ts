import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { useLocalStorage } from "./useLocalStorage";

beforeEach(() => localStorage.clear());

describe("useLocalStorage", () => {
  it("returns initial value when nothing is stored", () => {
    const { result } = renderHook(() => useLocalStorage("key", 42));
    expect(result.current[0]).toBe(42);
  });

  it("persists a value to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("key", 0));
    act(() => result.current[1](99));
    expect(result.current[0]).toBe(99);
    expect(JSON.parse(localStorage.getItem("key")!)).toBe(99);
  });

  it("reads an already-stored value on mount", () => {
    localStorage.setItem("key", JSON.stringify("hello"));
    const { result } = renderHook(() => useLocalStorage("key", ""));
    expect(result.current[0]).toBe("hello");
  });

  it("supports updater function", () => {
    const { result } = renderHook(() => useLocalStorage<number[]>("list", []));
    act(() => result.current[1]((prev) => [...prev, 1]));
    act(() => result.current[1]((prev) => [...prev, 2]));
    expect(result.current[0]).toEqual([1, 2]);
  });

  it("falls back to initial value when localStorage contains invalid JSON", () => {
    localStorage.setItem("key", "not-json{{{");
    const { result } = renderHook(() => useLocalStorage("key", "default"));
    expect(result.current[0]).toBe("default");
  });
});
