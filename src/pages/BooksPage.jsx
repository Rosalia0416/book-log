import { useState } from 'react'
import { Link } from 'react-router'
import { useBooks } from '../hooks/useBooks'
import BookList from '../components/BookList'
import StatusFilter from '../components/StatusFilter'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

const STATUSES = [
  { value: 'all', label: '전체' },
  { value: 'wish', label: '읽고 싶음' },
  { value: 'reading', label: '읽는 중' },
  { value: 'done', label: '완독' },
]

export default function BooksPage() {
  const { books, loading, error, reload } = useBooks()
  const [status, setStatus] = useState('all') // 필터는 화면 상태라 이 페이지가 가진다

  // 걸러진 목록은 state로 따로 저장하지 않고, 렌더링할 때마다 books + status로 계산
  const filtered = status === 'all' ? books : books.filter((b) => b.status === status)
  const options = STATUSES.map((s) => ({
    ...s,
    count: s.value === 'all' ? books.length : books.filter((b) => b.status === s.value).length,
  }))

  let content
  if (loading) content = <Loading />
  else if (error) content = <ErrorState onRetry={reload} />
  else if (books.length === 0)
    content = (
      <EmptyState>
        <Link to="/books/new" className="text-indigo-600 underline">첫 책 추가하기</Link>
      </EmptyState>
    )
  else if (filtered.length === 0) content = <EmptyState message="이 상태의 책이 없습니다." />
  else content = <BookList books={filtered} />

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">내 책장</h1>
      {!loading && !error && books.length > 0 && (
        <div className="mb-4">
          <StatusFilter options={options} value={status} onChange={setStatus} />
        </div>
      )}
      {content}
    </section>
  )
}
