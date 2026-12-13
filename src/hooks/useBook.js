import { useEffect, useState } from 'react'
import { fetchBook } from '../lib/booksApi'

export function useBook(id) {
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryKey, setRetryKey] = useState(0)

  // id가 바뀔 때마다 다시 요청
  useEffect(() => {
    let ignore = false // 이전 요청 응답이 늦게 와서 덮어쓰는 것 방지
    setLoading(true)
    setError(null)
    fetchBook(id)
      .then((data) => { if (!ignore) setBook(data) })
      .catch((e) => { if (!ignore) setError(e) })
      .finally(() => { if (!ignore) setLoading(false) })
    return () => { ignore = true }
  }, [id, retryKey])

  return { book, loading, error, retry: () => setRetryKey((k) => k + 1) }
}
