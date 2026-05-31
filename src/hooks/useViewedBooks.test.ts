import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { useViewedBooks } from "./useViewedBooks";
import { Book } from "../types/book";

beforeEach(() => localStorage.clear());

const makeBook = (n: number): Book => ({ key: `/works/OL${n}W`, title: `Book ${n}` });

describe("useViewedBooks", () => {
  it("starts with an empty list and page 1", () => {
    const { result } = renderHook(() => useViewedBooks());
    expect(result.current.viewedBooks).toEqual([]);
    expect(result.current.historyPage).toBe(1);
    expect(result.current.pageCountHistory).toBe(0);
  });

  it("addViewedBook prepends a book", () => {
    const { result } = renderHook(() => useViewedBooks());
    act(() => result.current.addViewedBook(makeBook(1)));
    act(() => result.current.addViewedBook(makeBook(2)));
    expect(result.current.viewedBooks[0].key).toBe("/works/OL2W");
    expect(result.current.viewedBooks[1].key).toBe("/works/OL1W");
  });

  it("deduplicates — re-adding an existing book moves it to the front", () => {
    const { result } = renderHook(() => useViewedBooks());
    act(() => result.current.addViewedBook(makeBook(1)));
    act(() => result.current.addViewedBook(makeBook(2)));
    act(() => result.current.addViewedBook(makeBook(1)));
    expect(result.current.viewedBooks.length).toBe(2);
    expect(result.current.viewedBooks[0].key).toBe("/works/OL1W");
  });

  it("caps the list at 50 items", () => {
    const { result } = renderHook(() => useViewedBooks());
    for (let i = 1; i <= 55; i++) {
      act(() => result.current.addViewedBook(makeBook(i)));
    }
    expect(result.current.viewedBooks.length).toBe(50);
    expect(result.current.viewedBooks[0].key).toBe("/works/OL55W");
  });

  it("paginatedHistory returns the first 5 books on page 1", () => {
    const { result } = renderHook(() => useViewedBooks());
    for (let i = 1; i <= 8; i++) {
      act(() => result.current.addViewedBook(makeBook(i)));
    }
    expect(result.current.paginatedHistory.length).toBe(5);
    expect(result.current.paginatedHistory[0].key).toBe("/works/OL8W");
  });

  it("setHistoryPage changes the visible slice", () => {
    const { result } = renderHook(() => useViewedBooks());
    for (let i = 1; i <= 8; i++) {
      act(() => result.current.addViewedBook(makeBook(i)));
    }
    act(() => result.current.setHistoryPage(2));
    expect(result.current.paginatedHistory.length).toBe(3);
    expect(result.current.paginatedHistory[0].key).toBe("/works/OL3W");
  });

  it("pageCountHistory reflects the number of pages", () => {
    const { result } = renderHook(() => useViewedBooks());
    for (let i = 1; i <= 11; i++) {
      act(() => result.current.addViewedBook(makeBook(i)));
    }
    expect(result.current.pageCountHistory).toBe(3);
  });

  it("persists viewed books to localStorage", () => {
    const { result } = renderHook(() => useViewedBooks());
    act(() => result.current.addViewedBook(makeBook(1)));
    const stored = JSON.parse(localStorage.getItem("viewedBooks")!);
    expect(stored[0].key).toBe("/works/OL1W");
  });

  it("loads existing history from localStorage on mount", () => {
    localStorage.setItem("viewedBooks", JSON.stringify([makeBook(99)]));
    const { result } = renderHook(() => useViewedBooks());
    expect(result.current.viewedBooks[0].key).toBe("/works/OL99W");
  });
});
