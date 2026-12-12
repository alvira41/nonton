import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUser } from '@/lib/supabase/auth'
import MovieGrid from '@/components/MovieGrid'
import { page } from '@/lib/ui'
import type { Movie } from '@/lib/types'

export default async function WatchlistPage() {
  const user = await getUser()
  if (!user) redirect('/login')

  const supabase = await createClient()
  const { data } = await supabase
    .from('watchlist')
    .select('movies(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
  const movies = ((data ?? []) as unknown as { movies: Movie }[]).map((r) => r.movies)

  return (
    <div className={page}>
      <h1 className="mb-8 text-4xl font-extrabold tracking-tight">Watchlist</h1>
      <MovieGrid movies={movies} />
    </div>
  )
}
