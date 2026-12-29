import { supabase } from './supabase'

// Supabase 호출만 모아둔 곳. 에러는 throw 해서 훅에서 잡는다.
export async function fetchBooks() {
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function fetchBook(id) {
  const { data, error } = await supabase.from('books').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  return data // 없으면 null
}

export async function createBook(book) {
  const { data, error } = await supabase.from('books').insert(book).select().single()
  if (error) throw error
  return data
}

export async function updateBook(id, book) {
  const { data, error } = await supabase.from('books').update(book).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteBook(id) {
  const { data, error } = await supabase.from('books').delete().eq('id', id).select()
  if (error) throw error
  if (data.length === 0) throw new Error('삭제된 책이 없습니다. 권한을 확인하세요.')
}

