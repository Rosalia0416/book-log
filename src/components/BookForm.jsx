import { useState } from 'react'
import Input from './Input'
import Button from './Button'
import StarRating from './StarRating'

const EMPTY = { title: '', author: '', status: 'wish', rating: 0, review: '' }
const RATING_TEXT = ['', '별로였어요', '아쉬웠어요', '보통이에요', '좋았어요', '인생책이에요']

function validate(values) {
  const errors = {}
  if (!values.title.trim()) errors.title = '제목을 입력하세요.'
  if (!values.author.trim()) errors.author = '저자를 입력하세요.'
  return errors
}

// 등록/수정 화면이 함께 쓰는 폼. 저장 방법(onSubmit)은 부모가 정한다.
export default function BookForm({ initialValues, onSubmit, onCancel, submitLabel = '저장' }) {
  const [values, setValues] = useState({ ...EMPTY, ...initialValues })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  // 모든 입력칸이 공유하는 change 핸들러: name 속성으로 어떤 필드인지 구분
  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined })) // 고치기 시작하면 에러 지움
  }

  async function handleSubmit(e) {
    e.preventDefault() // 브라우저 기본 동작(페이지 새로고침) 막기
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit({
        title: values.title.trim(),
        author: values.author.trim(),
        status: values.status,
        rating: values.rating || null, // 0(선택 안 함)은 DB에 null로
        review: values.review.trim(),
      })
    } catch (err) {
      setSubmitError(err.message || '저장에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-lg border bg-white p-6">
      <Input id="title" name="title" label="제목 *" value={values.title} onChange={handleChange} error={errors.title} />
      <Input id="author" name="author" label="저자 *" value={values.author} onChange={handleChange} error={errors.author} />

      <div>
        <label htmlFor="status" className="mb-1 block text-sm font-medium">상태</label>
        <select id="status" name="status" value={values.status} onChange={handleChange} className="w-full rounded border border-gray-300 px-3 py-2">
          <option value="wish">읽고 싶음</option>
          <option value="reading">읽는 중</option>
          <option value="done">완독</option>
        </select>
      </div>

      <div>
        <p className="mb-1 text-sm font-medium">별점</p>
        <StarRating value={values.rating} onChange={(n) => setValues((prev) => ({ ...prev, rating: n }))} />
        {/* 별점 미리보기: rating state가 바뀌면 이 문구가 즉시 다시 그려진다 */}
        <p className="mt-1 text-sm text-gray-600">
          {values.rating ? `${values.rating}점 · ${RATING_TEXT[values.rating]}` : '별점을 선택하세요'}
        </p>
      </div>

      <Input id="review" name="review" label="감상" multiline value={values.review} onChange={handleChange} />

      {submitError && <p className="rounded bg-red-50 p-3 text-sm text-red-700">저장 실패: {submitError}</p>}

      <div className="flex gap-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? '저장 중...' : submitLabel}
        </Button>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={submitting}>
            취소
          </Button>
        )}
      </div>
    </form>
  )
}
