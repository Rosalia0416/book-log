import { Link } from 'react-router'

const STATUS_LABEL = { wish: '읽고 싶음', reading: '읽는 중', done: '완독' }

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="block rounded-lg border bg-white p-4 hover:shadow">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">{book.title}</h3>
          <p className="text-sm text-gray-500">{book.author}</p>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded bg-gray-100 px-2 py-0.5 text-xs">{STATUS_LABEL[book.status]}</span>
      </div>
      {book.rating && <p className="mt-2 text-yellow-500">{'★'.repeat(book.rating)}</p>}
    </Link>
  )
}
