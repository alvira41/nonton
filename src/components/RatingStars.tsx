'use client'

import { useState, useTransition } from 'react'
import { rateMovie } from '@/lib/actions/user'
import { IconStar } from './icons'

// 5 bintang di layar, disimpan sebagai skor 1-10 (bintang x 2)
export default function RatingStars({
  movieId,
  slug,
  initial,
}: {
  movieId: string
  slug: string
  initial: number | null
}) {
  const [score, setScore] = useState<number | null>(initial)
  const [hover, setHover] = useState(0)
  const [pending, start] = useTransition()
  const active = hover || Math.round((score ?? 0) / 2)

  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            disabled={pending}
            aria-label={`Beri ${n} bintang`}
            onMouseEnter={() => setHover(n)}
            onClick={() => {
              setScore(n * 2)
              start(() => rateMovie(movieId, n * 2, slug))
            }}
          >
            <IconStar
              className={`h-7 w-7 transition ${n <= active ? 'text-amber-300' : 'text-white/20'}`}
            />
          </button>
        ))}
      </div>
      <p className="mt-1 text-xs text-violet-300/70">
        {score ? `Rating kamu: ${score}/10` : 'Ketuk bintang untuk menilai'}
      </p>
    </div>
  )
}