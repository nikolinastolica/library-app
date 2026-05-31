import { useNavigate } from "react-router-dom";
import { Alert } from "@mui/material";
import SearchBar from "../../components/SearchBar/SearchBar";
import BookContainer from "../../components/BookContainer/BookContainer";
import { useBookSearch } from "../../hooks/useBookSearch";
import { useViewedBooks } from "../../hooks/useViewedBooks";
import { Book } from "../../types/book";
import styles from "./Landing.module.css";

export default function Landing() {

  const navigate = useNavigate();
  const {
    results,
    paginatedResults,
    loading,
    error,
    hasSearched,
    page,
    pageCountResult,
    setPage,
    search,
    clear,
    currentQuery,
  } = useBookSearch();
  const {
    viewedBooks,
    paginatedHistory,
    historyPage,
    pageCountHistory,
    setHistoryPage,
    addViewedBook,
  } = useViewedBooks();

  const handleBookSelect = (book: Book) => {
    addViewedBook(book);
    const workId = book.key.replace("/works/", "");
    navigate(`/book/${workId}`, { state: { book } });
  };

  return (
    <>
      <div className={styles.header}>
        <div>
          <h1 className={styles.headerTitle}>Find your next book</h1>
          <p className={styles.headerSubtitle}>
            Discover millions of titles from around the world
          </p>
        </div>
        <SearchBar
          key={currentQuery}
          onSearch={search}
          onClear={clear}
          loading={loading}
          initialValue={currentQuery}
        />
      </div>

      {loading && (
        <BookContainer title="" books={[]} onBookClick={() => {}} isLoading />
      )}

      {error && (
        <Alert severity="error" style={{ marginBottom: 24 }}>
          {error}
        </Alert>
      )}

      {!loading && !hasSearched && !error && (
        <div className={styles.emptyState}>
          <h2 className={styles.emptyHeading}>
            Search for a book to get started
          </h2>
          <p className={styles.emptySubtext}>
            Type a title in the search bar above
          </p>
        </div>
      )}

      {!loading && hasSearched && results.length === 0 && (
        <p className={styles.noResults}>
          No books found with a cover. Try a different title.
        </p>
      )}

      {!loading && hasSearched && results.length > 0 && (
        <BookContainer
          title={`Results (${results.length})`}
          books={paginatedResults}
          onBookClick={handleBookSelect}
          page={page}
          pageCount={pageCountResult}
          onPageChange={setPage}
        />
      )}

      {viewedBooks.length > 0 && (
        <BookContainer
          title="Previously viewed"
          books={paginatedHistory}
          onBookClick={handleBookSelect}
          variant="history"
          page={historyPage}
          pageCount={pageCountHistory}
          onPageChange={setHistoryPage}
        />
      )}
    </>
  );
}
