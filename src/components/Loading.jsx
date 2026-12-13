export default function Loading({ message = '불러오는 중...' }) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-gray-500">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-indigo-600" />
      <p>{message}</p>
    </div>
  )
}
