import { Book } from '../types/book'

const BASE_URL = import.meta.env.VITE_API_BASE_URL
const COVERS_BASE_URL = import.meta.env.VITE_COVERS_BASE_URL

interface SearchResponse {
  docs: Book[]
}

export const searchBooks = async (searchTerm: string): Promise<Book[]> => {
  const response = await fetch(
    `${BASE_URL}/search.json?title=${encodeURIComponent(searchTerm)}&limit=20`
  )
  if (!response.ok) throw new Error('Failed to search books')
  const data: SearchResponse = await response.json()
  return data.docs.filter((book) => book.cover_i)
}

export const getBook = async (id: string): Promise<unknown> => {
  const response = await fetch(`${BASE_URL}/works/${id}.json`)
  if (!response.ok) throw new Error('Failed to fetch book')
  return response.json()
}

export const getCoverUrl = (coverId: number | undefined): string =>
  `${COVERS_BASE_URL}/b/id/${coverId}-L.jpg`
