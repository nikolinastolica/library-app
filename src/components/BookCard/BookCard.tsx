import { useState } from "react";
import {
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  Typography,
} from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { getCoverUrl } from "../../api/books";
import { Book } from "../../types/book";
import styles from "./BookCard.module.css";

interface BookCardProps {
  book: Book;
  onClick: () => void;
}

export default function BookCard({ book, onClick }: BookCardProps) {
  const [imgError, setImgError] = useState(false);
  const author = book.author_name?.[0] ?? "Unknown author";
  const year = book.first_publish_year ?? null;

  return (
    <Card className={styles.card}>
      <CardActionArea onClick={onClick} className={styles.actionArea}>
        {imgError ? (
          <div className={styles.imgFallback}>
            <MenuBookIcon className={styles.fallbackIcon} />
          </div>
        ) : (
          <CardMedia
            component="img"
            image={getCoverUrl(book.cover_i) ?? ""}
            alt={book.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className={styles.media}
          />
        )}
        <CardContent className={styles.content}>
          <Typography variant="body2" noWrap className={styles.bookTitle}>
            {book.title}
          </Typography>
          <Typography variant="caption" noWrap className={styles.textSecondary}>
            {author}
          </Typography>
          {year && (
            <Typography variant="caption" className={styles.textSecondary}>
              {year}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
