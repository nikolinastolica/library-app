import { useParams, useNavigate } from "react-router-dom";
import { Button, Chip, Divider, Alert } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { getCoverUrl } from "../../api/books";
import { useBookDetail } from "../../hooks/useBookDetail";
import BookDetailSkeleton from "./BookDetailSkeleton";
import styles from "./BookDetail.module.css";

export default function BookDetail() {
  const { workId } = useParams<{ workId: string }>();
  const navigate = useNavigate();

  const { details, loading, error, description } = useBookDetail(workId);
  const coverUrl = getCoverUrl(details?.covers?.[0]);

  return (
    <div className={styles.page}>
      <div className={styles.backBar}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          className={styles.backBtn}
        >
          Go back
        </Button>
      </div>

      {loading && <BookDetailSkeleton />}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && !details && (
        <Alert severity="warning">
          Book not found.
          <Button size="small" onClick={() => navigate(-1)}>
            Go back
          </Button>
        </Alert>
      )}

      {!loading && details && (
        <div className={styles.paper}>
          <div className={styles.coverCol}>
            {coverUrl && (
              <img
                src={coverUrl}
                alt={details.title}
                loading="lazy"
                className={styles.coverImg}
              />
            )}
          </div>

          <div className={styles.infoCol}>
            <h1 className={styles.bookTitle}>{details.title}</h1>

            {details.subjects && details.subjects.length > 0 && (
              <div className={styles.chips}>
                {details.subjects.slice(0, 8).map((s) => (
                  <Chip key={s} label={s} size="small" variant="outlined" />
                ))}
              </div>
            )}

            <Divider className={styles.divider} />

            <h2 className={styles.aboutHeading}>About this book</h2>
            <p className={styles.description}>{description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
