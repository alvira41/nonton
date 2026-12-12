'use client'

import { useState, useTransition } from 'react'
import { toggleWatchlist } from '@/lib/actions/user'
import { btnGlass } from '@/lib/ui'
import { IconHeart, IconPlus } from './icons'

export default function WatchlistButton({
  movieId,
  slug,
  initial,
  variant = 'default',
}: {
  movieId: string
  slug: string
  initial: boolean
  variant?: 'default' | 'card'
}) {
  const [inList, setInList] = useState(initial)
  const [pending, start] = useTransition()

  const cls =
    variant === 'card'
      ? 'flex w-full items-center justify-center gap-2 rounded-full bg-black/60 px-4 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-black/80 disabled:opacity-60'
      : btnGlass

  return (
    <button
      disabled={pending}
      onClick={() => {
        const current = inList
        setInList(!current)
        start(() => toggleWatchlist(movieId, slug, current))
      }}
      className={cls}
    >
      {inList ? (
        <IconHeart className="h-4 w-4 text-fuchsia-400" />
      ) : (
        <IconPlus className="h-4 w-4" />
      )}
      {inList ? 'Ada di daftar' : 'Tambah ke daftar'}
    </button>
  )
}