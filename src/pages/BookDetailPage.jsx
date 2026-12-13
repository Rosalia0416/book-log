import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useBook } from '../hooks/useBook'
import { deleteBook } from '../lib/booksApi'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import Button from '../components/Button'
import StarRating from '../components/StarRating'

export default function BookDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { book, loading, error, retry } = useBook(id)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  if (loading) return <Loading />
  if (error) return <ErrorState onRetry={retry} />
  if (!book) return <EmptyState message="해당 책을 찾을 수 없습니다." />

  async function handleDelete() {
    if (!window.confirm(`'${book.title}'을(를) 삭제할까요?`)) return // 취소 누르면 아무것도 안 함
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteBook(id)
      navigate('/books') // 목록 페이지가 다시 마운트되면서 useBooks가 새로 불러온다
    } catch (err) {
      setDeleteError(err.message || '삭제에 실패했습니다.')
      setDeleting(false)
    }
  }

  return (
    <article className="rounded-lg border bg-white p-6">
      <h1 className="text-2xl font-bold">{book.title}</h1>
      <p className="text-gray-500">{book.author}</p>
      {book.rating && <p className="mt-2"><StarRating value={book.rating} /></p>}
      <p className="mt-4 whitespace-pre-wrap">{book.review || '아직 감상이 없습니다.'}</p>

      {deleteError && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">삭제 실패: {deleteError}</p>}

      <div className="mt-6 flex items-center gap-3">
        <Link to="/books" className="text-gray-600 underline">목록으로</Link>
        <div className="ml-auto flex gap-2">
          <Button variant="secondary" onClick={() => navigate(`/books/${id}/edit`)} disabled={deleting}>
            수정
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? '삭제 중...' : '삭제'}
          </Button>
        </div>
      </div>
    </article>
  )
}
