
import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import type { Genre } from '@/lib/types'
import MovieForm from '../MovieForm'
import Link from 'next/link'

async function NewMovieContent() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('genres')
    .select('id,name,slug')
    .order('name')

  if (error) {
    throw new Error(`Gagal mengambil data genre: ${error.message}`)
  }

  const genres = (data ?? []) as Genre[]

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Tambah film
        </h1>

        <Link
          href="/admin/movies"
          className="text-sm text-violet-300 hover:text-white"
        >
          ← Kembali
        </Link>
      </div>

      <MovieForm genres={genres} />
    </>
  )
}

export default function NewMoviePage() {
  return (
    <Suspense
      fallback={
        <p className="text-violet-300">Memuat formulir tambah film...</p>
      }
    >
      <NewMovieContent />
    </Suspense>
  )
}
