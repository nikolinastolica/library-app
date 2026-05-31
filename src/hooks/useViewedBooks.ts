import { useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { Book } from "../types/book";

const HISTORY_PER_PAGE = 5;
const MAX_HISTORY = 50;

export function useViewedBooks() {
  const [viewedBooks, setViewedBooks] = useLocalStorage<Book[]>(
    "viewedBooks",
    [],
  );
  const [historyPage, setHistoryPage] = useState(1);

  const pageCountHistory = Math.ceil(viewedBooks.length / HISTORY_PER_PAGE);
  const paginatedHistory = viewedBooks.slice(
    (historyPage - 1) * HISTORY_PER_PAGE,
    historyPage * HISTORY_PER_PAGE,
  );

  const addViewedBook = (book: Book) => {
    setViewedBooks((prev) => {
      const filtered = prev.filter((b) => b.key !== book.key);
      return [book, ...filtered].slice(0, MAX_HISTORY);
    });
  };

  return {
    viewedBooks,
    paginatedHistory,
    historyPage,
    pageCountHistory,
    setHistoryPage,
    addViewedBook,
  };
}
