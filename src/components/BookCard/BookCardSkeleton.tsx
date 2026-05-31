import { Card, CardContent, Skeleton } from "@mui/material";
import styles from "./BookCard.module.css";

export default function BookCardSkeleton() {
  return (
    <Card className={styles.card}>
      <Skeleton variant="rectangular" height={300} />
      <CardContent className={styles.content}>
        <Skeleton variant="text" width="80%" height={20} />
        <Skeleton variant="text" width="55%" height={16} />
        <Skeleton variant="text" width="35%" height={16} />
      </CardContent>
    </Card>
  );
}
