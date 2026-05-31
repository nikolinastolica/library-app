import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import styles from "./NotFound.module.css";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.message}>Page not found</p>
      <Button variant="contained" onClick={() => navigate("/")}>
        Back to home
      </Button>
    </div>
  );
}
