import { useState } from 'react'
import { Card, CardActionArea, CardMedia, CardContent } from '@mui/material'
import { getCoverUrl } from '../../api/books'
import { Book } from '../../types/book'
import styles from './BookCard.module.css'

interface BookCardProps {
  book: Book
  onClick: () => void
}

export default function BookCard({ book, onClick }: BookCardProps) {
  const [imgError, setImgError] = useState(false)
  const author = book.author_name?.[0] ?? 'Unknown author'
  const year = book.first_publish_year ?? null

  if (imgError) return null

  return (
    <Card className={styles.card}>
      <CardActionArea className={styles.actionArea} onClick={onClick}>
        <CardMedia
          component="img"
          image={getCoverUrl(book.cover_i)}
          alt={book.title}
          className={styles.media}
          onError={() => setImgError(true)}
        />
        <CardContent className={styles.content}>
          <p className={styles.title}>{book.title}</p>
          <span className={styles.author}>{author}</span>
          {year && <span className={styles.year}>{year}</span>}
        </CardContent>
      </CardActionArea>
    </Card>
  )
}
