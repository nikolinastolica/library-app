import { useState, useCallback, useEffect } from "react";
import { TextField, Button, InputAdornment, IconButton } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  onSearch: (term: string) => void;
  onClear?: () => void;
  loading?: boolean;
  initialValue?: string;
}

export default function SearchBar({
  onSearch,
  onClear,
  loading = false,
  initialValue = "",
}: SearchBarProps) {
  const [inputValue, setInputValue] = useState(initialValue);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  }, []);

  useEffect(() => {
    setInputValue(initialValue);
  }, [initialValue]);

  const handleClear = useCallback(() => {
    setInputValue("");
    onClear?.();
  }, [onClear]);

  const handleSubmit = useCallback(
    (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      const trimmed = inputValue.trim();
      if (trimmed) onSearch(trimmed);
    },
    [inputValue, onSearch],
  );

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <TextField
        fullWidth
        placeholder="Search books by title..."
        value={inputValue}
        onChange={handleChange}
        disabled={loading}
        aria-label="Search books"
        slotProps={{
          input: {
            endAdornment: inputValue ? (
              <InputAdornment position="end">
                <IconButton
                  aria-label="Clear search"
                  onClick={handleClear}
                  edge="end"
                  size="small"
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null,
          },
        }}
        className={styles.bookSearch}
      />
      <Button
        type="submit"
        variant="contained"
        disabled={loading || !inputValue.trim()}
        aria-label="Submit search"
        sx={{
          borderRadius: "50px",
          px: 3,
          whiteSpace: "nowrap",
          textTransform: "none",
          fontWeight: 600,
        }}
      >
        Search
      </Button>
    </form>
  );
}
