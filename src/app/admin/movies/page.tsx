
import Link from 'next/link'
import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { deleteMovie } from '@/lib/actions/admin'
import { glass } from '@/lib/ui'
import type { Genre, Movie } from '@/lib/types'

type MovieRow = Movie & { genre_ids: number[] }

async function AdminMoviesContent() {
  const supabase = await createClient()

  const [moviesRes, genresRes, mgRes] = await Promise.all([
    supabase.from('movies').select('*').order('created_at', { ascending: false }),
    supabase.from('genres').select('id,name,slug').order('name'),
    supabase.from('movie_genres').select('movie_id,genre_id'),
  ])

  const movies = (moviesRes.data ?? []) as Movie[]
  const genres = (genresRes.data ?? []) as Genre[]

  const genreMap = new Map<string, number[]>()

  for (const row of (mgRes.data ?? []) as { movie_id: string; genre_id: number }[]) {
    const arr = genreMap.get(row.movie_id) ?? []
    arr.push(row.genre_id)
    genreMap.set(row.movie_id, arr)
  }

  const rows: MovieRow[] = movies.map((movie) => ({
    ...movie,
    genre_ids: genreMap.get(movie.id) ?? [],
  }))

  const byGenre = new Map<number, MovieRow[]>()

  for (const genre of genres) {
    byGenre.set(genre.id, [])
  }

  const uncategorized: MovieRow[] = []

  for (const movie of rows) {
    if (movie.genre_ids.length === 0) {
      uncategorized.push(movie)
    } else {
      for (const genreId of movie.genre_ids) {
        if (byGenre.has(genreId)) {
          byGenre.get(genreId)!.push(movie)
        } else {
          uncategorized.push(movie)
        }
      }
    }
  }

  function renderRow(movie: MovieRow) {
    return (
      <li
        key={movie.id}
        className="flex items-center justify-between gap-4 px-4 py-3"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="h-16 w-11 shrink-0 overflow-hidden rounded-lg bg-violet-950/60 ring-1 ring-white/10">
            {movie.poster_url ? (
              <img
                src={movie.poster_url}
                alt={`Poster ${movie.title}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full w-full place-items-center text-xs text-violet-300/50">
                No poster
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate font-medium text-white">
              {movie.title}
            </p>

            <p className="text-xs text-violet-300/50">
              {movie.release_year ?? '-'} · ★ {Number(movie.avg_rating).toFixed(1)}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href={`/admin/movies/${movie.id}/edit`}
            className="rounded border border-violet-400/40 px-2 py-1 text-sm text-violet-200 hover:bg-violet-500/20 hover:text-white"
          >
            Edit
          </Link>

          <form action={deleteMovie}>
            <input type="hidden" name="id" value={movie.id} />

            <button className="text-sm text-red-300 hover:text-red-200">
              Hapus
            </button>
          </form>
        </div>
      </li>
    )
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Kelola Film
        </h1>

        <Link
          href="/admin/movies/new"
          className="grid h-10 w-10 place-items-center rounded-full bg-violet-600 text-xl font-bold hover:bg-violet-500"
          aria-label="Tambah film"
        >
          +
        </Link>
      </div>

      {genres.map((genre) => {
        const list = byGenre.get(genre.id) ?? []

        if (list.length === 0) return null

        return (
          <section key={genre.id} className="mb-8">
            <h2 className="mb-3 text-xl font-semibold text-violet-100">
              {genre.name}
            </h2>

            <ul className={`${glass} divide-y divide-white/10`}>
              {list.map(renderRow)}
            </ul>
          </section>
        )
      })}

      {uncategorized.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-violet-100">
            Tanpa genre
          </h2>

          <ul className={`${glass} divide-y divide-white/10`}>
            {uncategorized.map(renderRow)}
          </ul>
        </section>
      )}

      {movies.length === 0 && (
        <p className="text-violet-300/70">
          Belum ada film.
        </p>
      )}
    </>
  )
}

export default function AdminMoviesPage() {
  return (
    <Suspense
      fallback={
        <p className="text-violet-300/70">
          Memuat daftar film...
        </p>
      }
    >
      <AdminMoviesContent />
    </Suspense>
  )
}
