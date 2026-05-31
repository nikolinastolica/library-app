import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useBookDetail } from "./useBookDetail";
import * as booksApi from "../api/books";

beforeEach(() => vi.restoreAllMocks());

describe("useBookDetail", () => {
  it("returns loading=true initially", () => {
    vi.spyOn(booksApi, "getBook").mockResolvedValue({ title: "Test" });
    const { result } = renderHook(() => useBookDetail("OL123W"));
    expect(result.current.loading).toBe(true);
  });

  it("populates details after fetch resolves", async () => {
    vi.spyOn(booksApi, "getBook").mockResolvedValue({
      title: "Dune",
      covers: [12345],
    });
    const { result } = renderHook(() => useBookDetail("OL123W"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.details?.title).toBe("Dune");
  });

  it("extracts string description", async () => {
    vi.spyOn(booksApi, "getBook").mockResolvedValue({
      title: "T",
      description: "Plain text.",
    });
    const { result } = renderHook(() => useBookDetail("OL1W"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.description).toBe("Plain text.");
  });

  it("extracts object description", async () => {
    vi.spyOn(booksApi, "getBook").mockResolvedValue({
      title: "T",
      description: { value: "From object." },
    });
    const { result } = renderHook(() => useBookDetail("OL1W"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.description).toBe("From object.");
  });

  it("falls back to default description when none provided", async () => {
    vi.spyOn(booksApi, "getBook").mockResolvedValue({ title: "T" });
    const { result } = renderHook(() => useBookDetail("OL1W"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.description).toBe("No description available.");
  });

  it("sets error when fetch fails", async () => {
    vi.spyOn(booksApi, "getBook").mockRejectedValue(new Error("Network error"));
    const { result } = renderHook(() => useBookDetail("OL1W"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe("Could not load book details.");
  });

  it("does nothing when workId is undefined", () => {
    const { result } = renderHook(() => useBookDetail(undefined));
    expect(result.current.loading).toBe(false);
    expect(result.current.details).toBeNull();
  });
});
