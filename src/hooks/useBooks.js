import { useCallback, useEffect, useState } from 'react'
import { fetchBooks } from '../lib/booksApi'

export function useBooks() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setBooks(await fetchBooks())
    } catch (e) {
      setError(e)
    } finally {
      setLoading(false)
    }
  }, [])

  // 마운트 시 1번 실행 (load는 useCallback이라 바뀌지 않음)
  useEffect(() => {
    load()
  }, [load])

  return { books, loading, error, reload: load }
}
