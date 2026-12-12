'use client'

import { useRef } from 'react'
import type { Movie } from '@/lib/types'
import MovieCard from './MovieCard'
import { IconChevron } from './icons'

export default function Carousel({ movies }: { movies: Movie[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' })

  if (movies.length === 0) return <p className="text-violet-300/70">Belum ada film.</p>

  const arrow =
    'absolute top-[38%] z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#140b26]/90 text-white shadow-lg backdrop-blur transition hover:bg-violet-600 md:grid'

  return (
    <div className="relative">
      <button aria-label="Geser kiri" onClick={() => scroll(-1)} className={`${arrow} -left-5`}>
        <IconChevron className="h-5 w-5 rotate-180" />
      </button>
      <div ref={ref} className="no-scrollbar flex gap-5 overflow-x-auto scroll-smooth pb-4 pt-1">
        {movies.map((m) => (
          <div key={m.id} className="w-40 shrink-0 sm:w-44 lg:w-48">
            <MovieCard movie={m} />
          </div>
        ))}
      </div>
      <button aria-label="Geser kanan" onClick={() => scroll(1)} className={`${arrow} -right-5`}>
        <IconChevron className="h-5 w-5" />
      </button>
    </div>
  )
}