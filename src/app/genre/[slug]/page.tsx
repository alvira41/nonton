import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import MovieGrid from '@/components/MovieGrid'
import { page } from '@/lib/ui'
import type { Genre, Movie } from '@/lib/types'

export default async function GenrePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: genre } = await supabase
    .from('genres')
    .select('id,name,slug')
    .eq('slug', slug)
    .maybeSingle()
  if (!genre) notFound()

  const { data } = await supabase
    .from('movie_genres')
    .select('movies(*)')
    .eq('genre_id', (genre as Genre).id)
  const movies = ((data ?? []) as unknown as { movies: Movie }[]).map((r) => r.movies)

  return (
    <div className={page}>
      <p className="text-sm text-violet-300/70">Genre</p>
      <h1 className="mb-8 text-4xl font-extrabold tracking-tight">{(genre as Genre).name}</h1>
      <MovieGrid movies={movies} />
    </div>
  )
}