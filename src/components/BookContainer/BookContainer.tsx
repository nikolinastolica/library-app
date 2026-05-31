import { Pagination } from '@mui/material'
import { useBreakpoints } from '../../hooks/useBreakpoints'
import BookCard from '../BookCard/BookCard'
import BookCardSkeleton from '../BookCard/BookCardSkeleton'
import { Book } from '../../types/book'
import styles from './BookContainer.module.css'

interface BookContainerProps {
  title: string
  books: Book[]
  onBookClick: (book: Book) => void
  page?: number
  pageCount?: number
  onPageChange?: (page: number) => void
  variant?: 'search' | 'history'
  isLoading?: boolean
}

// Isolated component so useBreakpoints (3 media-query listeners) is only
// mounted when the skeleton is actually rendered.
function LoadingSkeleton() {
  const { isLg, isMd, isSm } = useBreakpoints()
  const skeletonCount = isLg ? 5 : isMd ? 4 : isSm ? 3 : 2
  return (
    <section className={styles.section}>
      <div className={styles.searchGrid}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <BookCardSkeleton key={i} />
        ))}
      </div>
    </section>
  )
}

export default function BookContainer({
  title,
  books,
  onBookClick,
  page,
  pageCount,
  onPageChange,
  variant = 'search',
  isLoading = false,
}: BookContainerProps) {
  if (isLoading) {
    return <LoadingSkeleton />
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{title}</h2>
      <div className={variant === 'history' ? styles.historyGrid : styles.searchGrid}>
        {books.map((book) => (
          <BookCard key={book.key} book={book} onClick={() => onBookClick(book)} />
        ))}
      </div>
      {!!pageCount && pageCount > 1 && onPageChange && (
        <div className={styles.paginationWrapper}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, value) => onPageChange(value)}
            className={styles.pagination}
          />
        </div>
      )}
    </section>
  )
}
