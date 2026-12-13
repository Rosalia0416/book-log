// 선택된 값(value)만 강조해서 보여주고, 클릭하면 부모에게 알린다(onChange)
export default function StatusFilter({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="상태 필터">
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1 text-sm ${
              active ? 'bg-indigo-600 text-white' : 'border bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {opt.label}
            {opt.count !== undefined && <span className="ml-1 opacity-70">{opt.count}</span>}
          </button>
        )
      })}
    </div>
  )
}
