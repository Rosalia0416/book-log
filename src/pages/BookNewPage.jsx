import { useNavigate } from 'react-router'
import BookForm from '../components/BookForm'
import { createBook } from '../lib/booksApi'

export default function BookNewPage() {
  const navigate = useNavigate()

  // 실패하면 createBook이 throw → BookForm의 catch가 받아서 화면에 표시
  async function handleCreate(values) {
    const created = await createBook(values)
    navigate(`/books/${created.id}`)
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">책 추가</h1>
      <BookForm onSubmit={handleCreate} onCancel={() => navigate('/books')} submitLabel="등록" />
    </section>
  )
}
