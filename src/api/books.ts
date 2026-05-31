import { Book, BookDetails } from "../types/book";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const COVERS_BASE_URL = import.meta.env.VITE_COVERS_BASE_URL;
interface SearchResponse {
  docs: Book[];
}

export const searchBooks = async (searchTerm: string): Promise<Book[]> => {
  const response = await fetch(
    `${BASE_URL}/search.json?title=${encodeURIComponent(searchTerm)}`,
  );
  if (!response.ok) throw new Error("Failed to search books");
  const data: SearchResponse = await response.json();
  return (data.docs ?? []).filter((book) => book.cover_i);
};

export const getBook = async (id: string): Promise<BookDetails> => {
  const response = await fetch(`${BASE_URL}/works/${id}.json`);
  if (!response.ok) throw new Error("Failed to fetch book");
  return response.json() as Promise<BookDetails>;
};

export const getCoverUrl = (coverId: number | undefined): string | null =>
  coverId != null ? `${COVERS_BASE_URL}/b/id/${coverId}-L.jpg` : null;
