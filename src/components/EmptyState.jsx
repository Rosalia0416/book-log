export default function EmptyState({ message = '표시할 데이터가 없습니다.', children }) {
  return (
    <div className="rounded-lg border border-dashed p-10 text-center text-gray-500">
      <p>{message}</p>
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}
