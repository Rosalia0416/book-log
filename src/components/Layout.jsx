import { NavLink, Outlet } from 'react-router'

const linkClass = ({ isActive }) =>
  isActive ? 'font-bold text-indigo-600' : 'text-gray-600 hover:text-gray-900'

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-3xl items-center gap-6 p-4">
          <span className="text-lg font-bold">📚 BookLog</span>
          <NavLink to="/" end className={linkClass}>홈</NavLink>
          <NavLink to="/books" end className={linkClass}>내 책장</NavLink>
          <NavLink to="/books/new" className={linkClass}>책 추가</NavLink>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl p-4">
        <Outlet />
      </main>
    </div>
  )
}
