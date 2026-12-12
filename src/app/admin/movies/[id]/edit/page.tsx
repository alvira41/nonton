import { createClient } from '@/lib/supabase/server'
import type { Genre, Movie } from '@/lib/types'
import MovieForm from '../../MovieForm'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function EditMoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const [{ data: movie }, { data: genreRows }, { data: videoRows }, { data: genres }] = await Promise.all([
    supabase.from('movies').select('*').eq('id', id).maybeSingle(),
    supabase.from('movie_genres').select('genre_id').eq('movie_id', id),
    supabase.from('movie_videos').select('video_url').eq('movie_id', id).limit(1),
    supabase.from('genres').select('id,name,slug').order('name'),
  ])
  if (!movie) notFound()

  const m = movie as Movie
  const video_url = (videoRows?.[0] as { video_url?: string } | undefined)?.video_url ?? null
  const genre_ids = (genreRows ?? []).map((r: { genre_id: number }) => r.genre_id)

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-extrabold tracking-tight">Edit film</h1>
        <Link href="/admin/movies" className="text-sm text-violet-300 hover:text-white">← Kembali</Link>
      </div>
      <MovieForm
        genres={(genres ?? []) as Genre[]}
        initial={{
          id: m.id,
          title: m.title,
          description: m.description,
          poster_url: m.poster_url,
          backdrop_url: m.backdrop_url,
          tagline: m.tagline,
          cast_names: m.cast_names,
          creator: m.creator,
          age_rating: m.age_rating,
          trailer_url: m.trailer_url,
          photos: m.photos ?? [],
          release_year: m.release_year,
          duration_minutes: m.duration_minutes,
          video_url,
          genre_ids,
        }}
      />
    </>
  )
}
