import { useEffect, useState } from "react";
import { getBook } from "../api/books";
import { BookDetails } from "../types/book";

export function useBookDetail(workId: string | undefined) {
  const [details, setDetails] = useState<BookDetails | null>(null);
  const [loading, setLoading] = useState(Boolean(workId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!workId) return;
    let cancelled = false;
    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      setDetails(null);
      try {
        const data = await getBook(workId);
        if (!cancelled) setDetails(data);
      } catch {
        if (!cancelled) setError("Could not load book details.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchDetails();
    return () => {
      cancelled = true;
    };
  }, [workId]);

  const description =
    typeof details?.description === "string"
      ? details.description
      : (details?.description?.value ?? "No description available.");

  return { details, loading, error, description };
}
