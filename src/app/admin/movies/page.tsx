import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { deleteMovie } from '@/lib/actions/admin'
import { glass } from '@/lib/ui'
import type { Genre, Movie } from '@/lib/types'

export const dynamic = 'force-dynamic'

type MovieRow = Movie & { genre_ids: number[] }

export default async function AdminMoviesPage() {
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

  const rows: MovieRow[] = movies.map((m) => ({ ...m, genre_ids: genreMap.get(m.id) ?? [] }))

  const byGenre = new Map<number, MovieRow[]>()
  for (const g of genres) byGenre.set(g.id, [])
  const uncategorized: MovieRow[] = []
  for (const m of rows) {
    if (m.genre_ids.length === 0) uncategorized.push(m)
    else {
      for (const gid of m.genre_ids) {
        if (byGenre.has(gid)) byGenre.get(gid)!.push(m)
        else uncategorized.push(m)
      }
    }
  }

  function renderRow(m: MovieRow) {
    return (
      <li key={m.id} className="flex items-center justify-between gap-4 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="h-16 w-11 shrink-0 overflow-hidden rounded-lg bg-violet-950/60 ring-1 ring-white/10">
            {m.poster_url ? (
              <img src={m.poster_url} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full w-full place-items-center text-[10px] text-violet-300/50">—</div>
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium text-white">{m.title}</p>
            <p className="text-xs text-violet-300/50">
              {m.release_year ?? '-'} · ★ {Number(m.avg_rating).toFixed(1)}
            </p>
          </div>
        </div>
        <span className="flex shrink-0 items-center gap-3">
          <Link
            href={`/admin/movies/${m.id}/edit`}
            className="rounded border border-violet-400/40 px-2 py-1 text-sm text-violet-200 hover:bg-violet-500/20 hover:text-white"
          >
            Edit
          </Link>
          <form action={deleteMovie}>
            <input type="hidden" name="id" value={m.id} />
            <button className="text-sm text-red-300 hover:text-red-200">Hapus</button>
          </form>
        </span>
      </li>
    )
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight">Kelola Film</h1>
        <Link
          href="/admin/movies/new"
          className="grid h-10 w-10 place-items-center rounded-full bg-violet-600 text-xl font-bold hover:bg-violet-500"
          aria-label="Tambah film"
        >
          +
        </Link>
      </div>

      {genres.map((g) => {
        const list = byGenre.get(g.id) ?? []
        if (list.length === 0) return null
        return (
          <section key={g.id} className="mb-8">
            <h2 className="mb-3 text-xl font-semibold text-violet-100">{g.name}</h2>
            <ul className={`${glass} divide-y divide-white/10`}>{list.map(renderRow)}</ul>
          </section>
        )
      })}

      {uncategorized.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-violet-100">Tanpa genre</h2>
          <ul className={`${glass} divide-y divide-white/10`}>{uncategorized.map(renderRow)}</ul>
        </section>
      )}

      {movies.length === 0 && <p className="text-violet-300/70">Belum ada film.</p>}
    </>
  )
}
