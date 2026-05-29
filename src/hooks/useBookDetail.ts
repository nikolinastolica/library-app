import { useEffect, useState } from 'react'
import { getBook } from '../api/books'
import { BookDetails } from '../types/book'

export function useBookDetail(workId: string | undefined) {
  const [details, setDetails] = useState<BookDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!workId) return
    const fetchDetails = async () => {
      try {
        const data = await getBook(workId) as BookDetails
        setDetails(data)
      } catch {
        setError('Could not load book details.')
      } finally {
        setLoading(false)
      }
    }
    fetchDetails()
  }, [workId])

  const description =
    typeof details?.description === 'string'
      ? details.description
      : (details?.description?.value ?? 'No description available.')

  return { details, loading, error, description }
}
