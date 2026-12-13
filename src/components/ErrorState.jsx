export default function ErrorState({ message = '요청에 실패했습니다. 다시 시도하세요.', onRetry }) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700">
      <p>{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-3 rounded bg-red-600 px-4 py-1.5 text-white hover:bg-red-700">
          다시 시도
        </button>
      )}
    </div>
  )
}
