'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import WatchlistButton from './WatchlistButton'
import { IconPlay, IconStar } from './icons'
import { btnPrimary } from '@/lib/ui'

export type HeroSlide = {
  id: string
  slug: string
  title: string
  description: string | null
  image: string | null
  rating: number
  ratingCount: number
  duration: string | null
  genres: string[]
  inList: boolean
}

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (slides.length < 2) return
    const t = setTimeout(() => setI((x) => (x + 1) % slides.length), 7000)
    return () => clearTimeout(t)
  }, [i, slides.length])

  if (slides.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 pb-4 pt-28 sm:px-6 sm:pt-36">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Selamat datang</h1>
        <p className="mt-3 text-violet-200/70">Belum ada film. Tambahkan lewat halaman admin.</p>
      </section>
    )
  }

  return (
    <section className="relative h-[70vh] min-h-[420px] w-full overflow-hidden sm:h-[88vh] sm:min-h-[560px]">
      {slides.map((s, idx) => (
        <div
          key={s.id}
          inert={idx !== i}
          className={`absolute inset-0 transition-opacity duration-700 ${idx === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          {s.image ? (
            <img src={s.image} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-violet-800 via-fuchsia-900/70 to-[#0a0614]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0614] via-[#0a0614]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0614] via-transparent to-[#0a0614]/50" />

          <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 pt-20 sm:px-6 sm:pt-16">
            <div className="max-w-xl">
              {s.duration && <p className="text-xs text-violet-200/80 sm:text-sm">Durasi: {s.duration}</p>}
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">
                <span className="flex items-center gap-1 font-bold text-amber-300">
                  <IconStar className="h-4 w-4" />
                  {s.ratingCount > 0 ? s.rating.toFixed(1) : 'Baru'}
                </span>
                {s.genres.length > 0 && (
                  <span className="text-violet-200/70">{s.genres.join(' | ')}</span>
                )}
              </div>
              <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:mt-3 sm:text-5xl lg:text-6xl">
                {s.title}
              </h1>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-violet-100/80 sm:mt-4 sm:line-clamp-3 sm:text-base">
                {s.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 sm:mt-7 sm:gap-3">
                <Link href={`/watch/${s.slug}`} className={btnPrimary}>
                  <IconPlay className="h-4 w-4" /> TONTON
                </Link>
                <WatchlistButton movieId={s.id} slug={s.slug} initial={s.inList} />
              </div>
            </div>
          </div>
        </div>
      ))}

      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-8 flex justify-center gap-3">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1 w-14 rounded-full transition ${idx === i ? 'bg-violet-400' : 'bg-white/25 hover:bg-white/40'}`}
            />
          ))}
        </div>
      )}
    </section>
  )
}