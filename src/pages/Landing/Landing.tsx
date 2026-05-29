import { useNavigate } from "react-router-dom";
import { Typography, Alert, CircularProgress } from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import libraryLogo from "../../assets/library-logo.png";
import SearchBar from "../../components/SearchBar/SearchBar";
import BookContainer from "../../components/BookContainer/BookContainer";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useBookSearch } from "../../hooks/useBookSearch";
import { Book } from "../../types/book";
import styles from "./Landing.module.css";

export default function Landing() {
  const navigate = useNavigate();
  const [viewedBooks, setViewedBooks] = useLocalStorage<Book[]>(
    "viewedBooks",
    [],
  );
  const {
    results,
    paginatedResults,
    loading,
    error,
    hasSearched,
    page,
    pageCount,
    setPage,
    search,
    clear,
    currentQuery,
  } = useBookSearch();

  const handleBookSelect = (book: Book) => {
    setViewedBooks((prev) => {
      if (prev.some((b) => b.key === book.key)) return prev;
      return [book, ...prev].slice(0, 10);
    });
    const workId = book.key.replace("/works/", "");
    navigate(`/book/${workId}`, { state: { book } });
  };

  return (
    <>
      <div className={styles.hero}>
        <div>
          <Typography className={styles.heroTitle}>
            Find your next book
          </Typography>
          <Typography className={styles.heroSubtitle}>
            Discover millions of titles from around the world
          </Typography>
        </div>
        <SearchBar onSearch={search} onClear={clear} loading={loading} initialValue={currentQuery} />
      </div>

      {loading && (
        <div className={styles.loadingWrapper}>
          <CircularProgress />
        </div>
      )}

      {error && (
        <Alert severity="error" className={styles.alert}>
          {error}
        </Alert>
      )}

      {!loading && !hasSearched && (
        <div className={styles.emptyState}>
          <MenuBookIcon className={styles.emptyIcon} />
          <Typography variant="h6" color="text.secondary">
            Search for a book to get started
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Type a title in the search bar above
          </Typography>
        </div>
      )}

      {!loading && hasSearched && results.length === 0 && (
        <Alert severity="info">
          No books found with a cover. Try a different title.
        </Alert>
      )}

      {!loading && results.length > 0 && (
        <BookContainer
          title={`Results (${results.length})`}
          books={paginatedResults}
          onBookClick={handleBookSelect}
          page={page}
          pageCount={pageCount}
          onPageChange={setPage}
        />
      )}

      {viewedBooks.length > 0 && (
        <BookContainer
          title="Previously viewed"
          books={viewedBooks}
          onBookClick={handleBookSelect}
        />
      )}
    </>
  );
}
