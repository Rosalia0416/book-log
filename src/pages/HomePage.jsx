import { Link } from 'react-router'

export default function HomePage() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-3xl font-bold">나만의 독서 기록장</h1>
      <p className="mt-3 text-gray-600">읽은 책, 읽는 중인 책, 읽고 싶은 책을 기록하세요.</p>
      <Link to="/books" className="mt-6 inline-block rounded bg-indigo-600 px-5 py-2 text-white">
        내 책장 보기
      </Link>
    </section>
  )
}
