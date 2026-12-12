
import { createClient } from '@/lib/supabase/server'
import MovieGrid from '@/components/MovieGrid'
import type { Movie } from '@/lib/types'

export const instant = false

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = '' } = await searchParams
  const query = q.trim()

  let movies: Movie[] = []

  if (query) {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .ilike('title', `%${query}%`)
      .order('title')

    if (error) {
      throw new Error(`Gagal mencari film: ${error.message}`)
    }

    movies = (data ?? []) as Movie[]
  }

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">
        {query ? `Hasil pencarian: "${query}"` : 'Cari film'}
      </h1>

      {query ? (
        <MovieGrid movies={movies} />
      ) : (
        <p className="text-neutral-400">
          Ketik judul film di kolom pencarian.
        </p>
      )}
    </>
  )
}
