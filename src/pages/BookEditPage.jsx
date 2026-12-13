import { useNavigate, useParams } from 'react-router'
import { useBook } from '../hooks/useBook'
import { updateBook } from '../lib/booksApi'
import BookForm from '../components/BookForm'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

export default function BookEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { book, loading, error, retry } = useBook(id) // 상세 페이지와 같은 훅 재사용

  if (loading) return <Loading />
  if (error) return <ErrorState onRetry={retry} />
  if (!book) return <EmptyState message="해당 책을 찾을 수 없습니다." />

  async function handleUpdate(values) {
    await updateBook(id, values)
    navigate(`/books/${id}`)
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">책 수정</h1>
      <BookForm
        key={book.id} // 다른 책으로 바뀌면 폼 state를 새로 만들도록
        initialValues={{
          title: book.title,
          author: book.author,
          status: book.status ?? 'wish',
          rating: book.rating ?? 0, // DB의 null → 폼에서는 0(선택 안 함)
          review: book.review ?? '',
        }}
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/books/${id}`)}
        submitLabel="수정 완료"
      />
    </section>
  )
}
