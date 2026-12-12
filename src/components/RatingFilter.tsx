'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { IconStar } from './icons'

export default function RatingFilter({
  initial,
  params,
}: {
  initial: number
  params: Record<string, string | undefined>
}) {
  const router = useRouter()
  const [value, setValue] = useState(initial)

  function commit(v: number) {
    const p = new URLSearchParams()
    for (const [k, val] of Object.entries(params)) if (val) p.set(k, val)
    if (v > 0) p.set('min', String(v))
    const s = p.toString()
    router.push(`/${s ? `?${s}` : ''}#film`, { scroll: false })
  }

  return (
    <label className="flex items-center gap-3 text-sm text-violet-200">
      <IconStar className="h-4 w-4 text-amber-300" />
      <span className="hidden sm:inline">Rating minimal</span>
      <input
        type="range"
        min={0}
        max={10}
        step={0.5}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        onPointerUp={(e) => commit(Number(e.currentTarget.value))}
        onKeyUp={(e) => commit(Number(e.currentTarget.value))}
        className="w-36 accent-violet-500"
      />
      <span className="w-8 text-right font-semibold">{value.toFixed(1)}</span>
    </label>
  )
}