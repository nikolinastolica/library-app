import { Pagination } from '@mui/material'
import BookCard from '../BookCard/BookCard'
import { Book } from '../../types/book'
import styles from './BookContainer.module.css'

interface BookContainerProps {
  title: string
  books: Book[]
  onBookClick: (book: Book) => void
  page?: number
  pageCount?: number
  onPageChange?: (page: number) => void
}

export default function BookContainer({
  title,
  books,
  onBookClick,
  page,
  pageCount,
  onPageChange,
}: BookContainerProps) {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.grid}>
        {books.map((book) => (
          <BookCard key={book.key} book={book} onClick={() => onBookClick(book)} />
        ))}
      </div>
      {pageCount && pageCount > 1 && onPageChange && (
        <div className={styles.pagination}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, value) => onPageChange(value)}
            color="primary"
          />
        </div>
      )}
    </section>
  )
}
