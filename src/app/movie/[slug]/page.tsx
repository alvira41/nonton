
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUser } from '@/lib/supabase/auth'
import WatchlistButton from '@/components/WatchlistButton'
import { IconPlay, IconStar } from '@/components/icons'
import { btnPrimary, glass, page } from '@/lib/ui'
import type { Movie } from '@/lib/types'

export const instant = false

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()
  const user = await getUser()

  const { data: movie, error } = await supabase
    .from('movies')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()

  if (error) {
    throw new Error(`Gagal mengambil detail film: ${error.message}`)
  }

  if (!movie) {
    notFound()
  }

  const m = movie as Movie

  const inList = user
    ? !!(
        await supabase
          .from('watchlist')
          .select('movie_id')
          .eq('user_id', user.id)
          .eq('movie_id', m.id)
          .maybeSingle()
      ).data
    : false

  return (
    <div className={page}>
      <div className={`${glass} overflow-hidden`}>
        {m.backdrop_url && (
          <img
            src={m.backdrop_url}
            alt=""
            className="h-64 w-full object-cover sm:h-80"
          />
        )}

        <div className="grid gap-6 p-4 sm:gap-8 sm:p-6 md:grid-cols-[240px_1fr] md:p-10">
          <div className="mx-auto w-48 overflow-hidden rounded-2xl bg-violet-950/50 ring-1 ring-white/10 sm:w-60 md:mx-0">
            {m.poster_url ? (
              <img
                src={m.poster_url}
                alt={m.title}
                className="w-full"
              />
            ) : (
              <div className="grid aspect-[2/3] place-items-center text-violet-300/40">
                No poster
              </div>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              {m.title}
            </h1>

            {m.tagline && (
              <p className="mt-2 text-violet-200/80">{m.tagline}</p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-violet-200/80 sm:gap-3 sm:text-sm">
              <span className="flex items-center gap-1 font-bold text-amber-300">
                <IconStar className="h-4 w-4" />
                {Number(m.avg_rating) > 0
                  ? Number(m.avg_rating).toFixed(1)
                  : 'Baru'}
              </span>

              {m.release_year && <span>{m.release_year}</span>}
              {m.duration_minutes && <span>{m.duration_minutes} menit</span>}
              {m.age_rating && <span>{m.age_rating}</span>}
            </div>

            {m.description && (
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-violet-100/85 sm:mt-6 sm:text-base">
                {m.description}
              </p>
            )}

            {m.creator && (
              <p className="mt-4 text-xs text-violet-300/70 sm:text-sm">
                Kreator: {m.creator}
              </p>
            )}

            {m.cast_names && (
              <p className="mt-1 text-xs text-violet-300/70 sm:text-sm">
                Pemeran: {m.cast_names}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
              <Link href={`/watch/${m.slug}`} className={btnPrimary}>
                <IconPlay className="h-4 w-4" /> TONTON
              </Link>

              <WatchlistButton
                movieId={m.id}
                slug={m.slug}
                initial={inList}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
