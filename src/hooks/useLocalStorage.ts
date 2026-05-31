import { useState, useEffect, useRef } from "react";

export const useLocalStorage = <T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Skip the write on the initial mount — the value was just read from storage
  // (or equals initialValue which doesn't need to be persisted yet).
  const isMounted = useRef(false);
  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      if (error instanceof DOMException && error.name === "QuotaExceededError") {
        console.error(`[useLocalStorage] Storage quota exceeded for key "${key}".`);
      } else {
        console.error(`[useLocalStorage] Failed to persist key "${key}":`, error);
      }
    }
  }, [key, storedValue]);

  const setValue = (value: T | ((prev: T) => T)) => {
    setStoredValue((prev) =>
      typeof value === "function"
        ? (value as (prev: T) => T)(prev)
        : value
    );
  };

  return [storedValue, setValue];
};
