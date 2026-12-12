import { createClient } from '@/lib/supabase/server'
import type { Genre } from '@/lib/types'
import MovieForm from '../MovieForm'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function NewMoviePage() {
  const supabase = await createClient()
  const { data } = await supabase.from('genres').select('id,name,slug').order('name')
  const genres = (data ?? []) as Genre[]

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-extrabold tracking-tight">Tambah film</h1>
        <Link href="/admin/movies" className="text-sm text-violet-300 hover:text-white">← Kembali</Link>
      </div>
      <MovieForm genres={genres} />
    </>
  )
}
