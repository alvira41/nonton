import Link from 'next/link'
import type { Movie } from '@/lib/types'
import { IconPlay, IconStar } from './icons'

export default function MovieCard({ movie }: { movie: Movie }) {
  const rating = Number(movie.avg_rating)
  return (
    <Link href={`/movie/${movie.slug}`} className="group block">
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-gradient-to-br from-violet-900 to-fuchsia-950 shadow-xl shadow-black/50 ring-1 ring-white/10 transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-violet-600/40 group-hover:ring-violet-400/70">
        {movie.poster_url ? (
          <img src={movie.poster_url} alt={movie.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center p-3 text-center text-sm font-semibold text-violet-200">
            {movie.title}
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-violet-950/50 opacity-0 transition group-hover:opacity-100">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-violet-600 shadow-lg shadow-violet-600/50">
            <IconPlay className="h-5 w-5" />
          </span>
        </div>
      </div>
      <h3 className="mt-3 truncate text-sm font-semibold">{movie.title}</h3>
      <div className="mt-0.5 flex items-center justify-between text-xs">
        <span className="text-violet-300/60">{movie.release_year ?? '-'}</span>
        <span className="flex items-center gap-1 font-semibold text-amber-300">
          <IconStar className="h-3 w-3" />
          {rating > 0 ? rating.toFixed(1) : '-'}
        </span>
      </div>
    </Link>
  )
}