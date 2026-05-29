import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchBooks } from '../api/books'
import { Book } from '../types/book'

const ITEMS_PER_PAGE = 16

export function useBookSearch() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [results, setResults] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  const urlPage = parseInt(searchParams.get('page') || '1', 10)
  const page = isNaN(urlPage) || urlPage < 1 ? 1 : urlPage
  const currentQuery = searchParams.get('q') || ''

  const setPage = (newPage: number) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      next.set('page', String(newPage))
      return next
    }, { replace: true })
  }

  const search = async (term: string) => {
    setLoading(true)
    setError(null)
    setSearchParams({ q: term, page: '1' }, { replace: true })
    try {
      const books = await searchBooks(term)
      setResults(books)
      setHasSearched(true)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Restore search results when returning to the page with a query in the URL
  useEffect(() => {
    const q = searchParams.get('q')
    if (!q) return
    setLoading(true)
    setError(null)
    searchBooks(q)
      .then(books => {
        setResults(books)
        setHasSearched(true)
      })
      .catch(() => setError('Something went wrong. Please try again.'))
      .finally(() => setLoading(false))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const clear = () => {
    setResults([])
    setHasSearched(false)
    setError(null)
    setSearchParams({}, { replace: true })
  }

  const pageCount = Math.ceil(results.length / ITEMS_PER_PAGE)
  const paginatedResults = results.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  return { results, paginatedResults, loading, error, hasSearched, page, pageCount, setPage, search, clear, currentQuery }
}
