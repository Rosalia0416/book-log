// label + 입력칸 + 에러 메시지를 한 묶음으로. multiline이면 textarea로 바뀐다.
export default function Input({ id, label, error, multiline = false, ...rest }) {
  const Field = multiline ? 'textarea' : 'input'
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <Field
        id={id}
        aria-invalid={Boolean(error)}
        className={`w-full rounded border px-3 py-2 ${error ? 'border-red-500' : 'border-gray-300'}`}
        rows={multiline ? 5 : undefined}
        {...rest}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}
