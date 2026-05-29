import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { Typography, Button, Grid, Chip, Divider, CircularProgress, Alert, Paper } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { getCoverUrl } from '../../api/books'
import { LocationState } from '../../types/book'
import { useBookDetail } from '../../hooks/useBookDetail'
import styles from './BookDetail.module.css'

export default function BookDetail() {
  const { workId } = useParams<{ workId: string }>()
  const { state } = useLocation() as { state: LocationState | null }
  const navigate = useNavigate()
  const book = state?.book

  const { details, loading, error, description } = useBookDetail(workId)

  return (
    <>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} className={styles.backButton}>
        Back to search
      </Button>

      {loading && (
        <div className={styles.loadingWrapper}>
          <CircularProgress />
        </div>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && details && (
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <img
              src={getCoverUrl(book?.cover_i ?? details.covers?.[0])}
              alt={book?.title ?? details.title}
              className={styles.coverImage}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 8, md: 9 }}>
            <Typography variant="h4" gutterBottom>
              {book?.title ?? details.title}
            </Typography>

            <div className={styles.authorChips}>
              {book?.author_name?.map((a) => (
                <Chip key={a} label={a} size="small" variant="outlined" />
              ))}
            </div>

            <Paper variant="outlined" className={styles.metaPaper}>
              <Grid container spacing={2}>
                {book?.first_publish_year && (
                  <Grid size={{ xs: 6, sm: 3 }}>
                    <Typography variant="caption" color="text.secondary">First published</Typography>
                    <Typography variant="body2">{book.first_publish_year}</Typography>
                  </Grid>
                )}
                {book?.publisher?.[0] && (
                  <Grid size={{ xs: 6, sm: 3 }}>
                    <Typography variant="caption" color="text.secondary">Publisher</Typography>
                    <Typography variant="body2">{book.publisher[0]}</Typography>
                  </Grid>
                )}
                {book?.number_of_pages_median && (
                  <Grid size={{ xs: 6, sm: 3 }}>
                    <Typography variant="caption" color="text.secondary">Pages</Typography>
                    <Typography variant="body2">{book.number_of_pages_median}</Typography>
                  </Grid>
                )}
              </Grid>
            </Paper>

            <Divider className={styles.divider} />

            <Typography variant="h6" gutterBottom>About this book</Typography>
            <Typography variant="body2" color="text.secondary" className={styles.description}>
              {description}
            </Typography>
          </Grid>
        </Grid>
      )}
    </>
  )
}
