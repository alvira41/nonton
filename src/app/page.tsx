
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { getUser } from '@/lib/supabase/auth'
import HeroSlider, { type HeroSlide } from '@/components/HeroSlider'
import Carousel from '@/components/Carousel'
import MovieGrid from '@/components/MovieGrid'
import RatingFilter from '@/components/RatingFilter'
import { IconFilm, IconTrend } from '@/components/icons'
import { formatDuration } from '@/lib/utils'
import { pill, pillOn, pillOff } from '@/lib/ui'
import type { Genre, Movie } from '@/lib/types'

type HeroMovie = Movie & { movie_genres: { genres: { name: string } }[] }
type Params = { tab?: string; genre?: string; sort?: string; min?: string }

const NONE = '00000000-0000-0000-0000-000000000000'

export const instant = false

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Params>
}) {
  const sp = await searchParams
  const tab = ['popular', 'top', 'new'].includes(sp.tab ?? '') ? sp.tab! : 'popular'
  const sort = ['latest', 'year', 'az'].includes(sp.sort ?? '') ? sp.sort! : 'latest'
  const min = Math.min(10, Math.max(0, Number(sp.min) || 0))

  const supabase = await createClient()
  const user = await getUser()

  const trend = supabase.from('movies').select('*')
  const trendSorted =
    tab === 'top'
      ? trend.order('avg_rating', { ascending: false })
      : tab === 'new'
        ? trend.order('created_at', { ascending: false })
        : trend.order('rating_count', { ascending: false }).order('created_at', { ascending: false })

  const [heroRes, trendRes, genreRes, listRes] = await Promise.all([
    supabase
      .from('movies')
      .select('*, movie_genres(genres(name))')
      .order('created_at', { ascending: false })
      .limit(3),
    trendSorted.limit(15),
    supabase.from('genres').select('id,name,slug').order('name'),
    user ? supabase.from('watchlist').select('movie_id').eq('user_id', user.id) : Promise.resolve(null),
  ])

  const genres = (genreRes.data ?? []) as Genre[]
  const activeGenre = genres.find((g) => g.slug === sp.genre)

  let catalog = supabase.from('movies').select('*')
  if (activeGenre) {
    const { data } = await supabase.from('movie_genres').select('movie_id').eq('genre_id', activeGenre.id)
    const ids = (data ?? []).map((r) => r.movie_id as string)
    catalog = catalog.in('id', ids.length ? ids : [NONE])
  }
  if (min > 0) catalog = catalog.gte('avg_rating', min)
  catalog =
    sort === 'az'
      ? catalog.order('title')
      : sort === 'year'
        ? catalog.order('release_year', { ascending: false, nullsFirst: false })
        : catalog.order('created_at', { ascending: false })

  const { data: catalogData } = await catalog.limit(24)

  const saved = new Set((listRes?.data ?? []).map((r) => r.movie_id as string))
  const slides: HeroSlide[] = ((heroRes.data ?? []) as unknown as HeroMovie[]).map((m) => ({
    id: m.id,
    slug: m.slug,
    title: m.title,
    description: m.description,
    image: m.backdrop_url || m.poster_url,
    rating: Number(m.avg_rating),
    ratingCount: m.rating_count,
    duration: formatDuration(m.duration_minutes),
    genres: m.movie_genres.map((mg) => mg.genres.name),
    inList: saved.has(m.id),
  }))

  const href = (over: Record<string, string | undefined>, hash: string) => {
    const merged: Record<string, string | undefined> = {
      tab: sp.tab, genre: sp.genre, sort: sp.sort, min: sp.min, ...over,
    }
    const p = new URLSearchParams()
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v)
    const s = p.toString()
    return `/${s ? `?${s}` : ''}#${hash}`
  }

  const tabCls = (on: boolean) =>
    `border-b-2 pb-3 text-sm font-medium transition ${on ? 'border-violet-400 text-white' : 'border-transparent text-violet-300/60 hover:text-white'}`

  return (
    <>
      <HeroSlider slides={slides} />

      <div className="mx-auto max-w-7xl space-y-20 px-6 pb-24 pt-14">
        <section id="trending" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10">
            <h2 className="flex items-center gap-3 pb-3 text-2xl font-bold">
              <IconTrend className="h-6 w-6 text-violet-400" /> Sedang Tren
            </h2>
            <div className="flex gap-8">
              <Link href={href({ tab: 'popular' }, 'trending')} className={tabCls(tab === 'popular')}>Populer</Link>
              <Link href={href({ tab: 'top' }, 'trending')} className={tabCls(tab === 'top')}>Rating tertinggi</Link>
              <Link href={href({ tab: 'new' }, 'trending')} className={tabCls(tab === 'new')}>Terbaru</Link>
            </div>
          </div>
          <div className="mt-6">
            <Carousel movies={(trendRes.data ?? []) as Movie[]} />
          </div>
        </section>

        <section id="film" className="scroll-mt-24">
          <h2 className="flex items-center gap-3 border-b border-white/10 pb-3 text-2xl font-bold">
            <IconFilm className="h-6 w-6 text-violet-400" /> Film
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link href={href({ genre: undefined }, 'film')} className={`${pill} ${!activeGenre ? pillOn : pillOff}`}>
              Semua
            </Link>
            {genres.map((g) => (
              <Link
                key={g.id}
                href={href({ genre: g.slug }, 'film')}
                className={`${pill} ${activeGenre?.id === g.id ? pillOn : pillOff}`}
              >
                {g.name}
              </Link>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="mr-1 text-violet-300/70">Urutkan:</span>
              {[
                ['latest', 'Terbaru'],
                ['year', 'Tahun'],
                ['az', 'A-Z'],
              ].map(([key, label]) => (
                <Link key={key} href={href({ sort: key }, 'film')} className={`${pill} ${sort === key ? pillOn : pillOff}`}>
                  {label}
                </Link>
              ))}
            </div>
            <RatingFilter initial={min} params={{ tab: sp.tab, genre: sp.genre, sort: sp.sort }} />
          </div>

          <div className="mt-8">
            <MovieGrid movies={(catalogData ?? []) as Movie[]} />
          </div>
        </section>
      </div>
    </>
  )
}
