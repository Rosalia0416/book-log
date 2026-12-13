// onChange가 있으면 클릭해서 고르는 입력용, 없으면 별만 보여주는 표시용
export default function StarRating({ value = 0, onChange, max = 5 }) {
  const stars = Array.from({ length: max }, (_, i) => i + 1)

  if (!onChange) {
    return (
      <span className="text-yellow-500" aria-label={`별점 ${value}점`}>
        {stars.map((n) => (n <= value ? '★' : '☆')).join('')}
      </span>
    )
  }

  return (
    <div className="flex gap-1">
      {stars.map((n) => (
        <button
          key={n}
          type="button" // form 안에서 눌러도 submit 되지 않게
          onClick={() => onChange(n)}
          aria-label={`${n}점`}
          className={`text-2xl ${n <= value ? 'text-yellow-500' : 'text-gray-300'} hover:scale-110`}
        >
          ★
        </button>
      ))}
    </div>
  )
}
