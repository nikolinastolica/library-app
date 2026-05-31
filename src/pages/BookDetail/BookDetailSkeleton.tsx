import { Skeleton, Divider } from "@mui/material";
import styles from "./BookDetail.module.css";

export default function BookDetailSkeleton() {
  return (
    <div className={styles.paper}>
      <div className={styles.coverCol}>
        <Skeleton variant="rectangular" />
      </div>

      <div className={styles.infoCol}>
        <Skeleton
          variant="text"
          width="75%"
          height={52}
          style={{ marginBottom: 12 }}
        />
        <div className={styles.authors}>
          <Skeleton variant="rounded" width={90} height={26} />
          <Skeleton variant="rounded" width={110} height={26} />
        </div>

        <Divider className={styles.divider} />

        <Skeleton
          variant="text"
          width="30%"
          height={30}
          style={{ marginBottom: 16 }}
        />
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton
            key={i}
            variant="text"
            width={i === 5 ? "60%" : "100%"}
            height={20}
            style={{ marginBottom: 4 }}
          />
        ))}
      </div>
    </div>
  );
}
