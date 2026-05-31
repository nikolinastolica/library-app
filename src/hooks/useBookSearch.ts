import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchBooks } from "../api/books";
import { Book } from "../types/book";

const ITEMS_PER_PAGE_RESULTS = 15;

export function useBookSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [results, setResults] = useState<Book[]>([]);
  const [fetchedQuery, setFetchedQuery] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const urlPage = parseInt(searchParams.get("page") || "1", 10);
  const page = isNaN(urlPage) || urlPage < 1 ? 1 : urlPage;
  const currentQuery = searchParams.get("q") || "";

  const hasSearched = fetchedQuery !== null;

  const withPageUpdated = (newPage: number) => (prev: URLSearchParams) => {
    const next = new URLSearchParams(prev);
    next.set("page", String(newPage));
    return next;
  };

  const setPage = (newPage: number) => {
    setSearchParams(withPageUpdated(newPage), { replace: true });
  };

  const search = (term: string) => {
    setFetchedQuery(null);
    setError(null);
    setSearchParams({ q: term, page: "1" }, { replace: true });
  };

  useEffect(() => {
    if (!currentQuery || currentQuery === fetchedQuery) return;
    let cancelled = false;
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const books = await searchBooks(currentQuery);
        if (!cancelled) {
          setResults(books);
          setFetchedQuery(currentQuery);
        }
      } catch {
        if (!cancelled) {
          setError("Something went wrong. Please try again.");
          setFetchedQuery(currentQuery);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchBooks();
    return () => {
      cancelled = true;
    };
  }, [currentQuery, fetchedQuery]);

  const clear = () => {
    setResults([]);
    setFetchedQuery(null);
    setError(null);
    setLoading(false);
    setSearchParams({}, { replace: true });
  };

  const pageCountResult = Math.ceil(results.length / ITEMS_PER_PAGE_RESULTS);
  const existingPage =
    pageCountResult > 0 ? Math.min(page, pageCountResult) : 1;
  const paginatedResults = results.slice(
    (existingPage - 1) * ITEMS_PER_PAGE_RESULTS,
    existingPage * ITEMS_PER_PAGE_RESULTS,
  );

  useEffect(() => {
    if (pageCountResult > 0 && page > pageCountResult) {
      setSearchParams(withPageUpdated(pageCountResult), { replace: true });
    }
  }, [page, pageCountResult, setSearchParams]);

  return {
    results,
    paginatedResults,
    loading,
    error,
    hasSearched,
    page: existingPage,
    pageCountResult,
    setPage,
    search,
    clear,
    currentQuery,
  };
}
