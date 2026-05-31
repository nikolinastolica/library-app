import { useState, useCallback } from "react";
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleClear = useCallback(() => {
    setInputValue("");
    onClear?.();
  }, [onClear]);

  const trimmed = inputValue.trim();

  const handleSubmit = useCallback(
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (trimmed) onSearch(trimmed);
    },
    [trimmed, onSearch],
  );

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <TextField
        fullWidth
        placeholder="Search books by title..."
        value={inputValue}
        onChange={handleChange}
        disabled={loading}
        aria-label="Search books"
        className={styles.input}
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
      />
      <Button
        type="submit"
        variant="contained"
        color="primary"
        disabled={loading || !trimmed}
        aria-label="Submit search"
        className={styles.button}
      >
        Search
      </Button>
    </form>
  );
}
