import { IconStar } from './icons'

export default function RatingRing({ value, count }: { value: number; count: number }) {
  const pct = Math.max(0, Math.min(10, value)) * 10
  return (
    <div className="flex flex-col items-center">
      <div
        className="relative grid h-40 w-40 place-items-center rounded-full shadow-[0_0_40px_rgba(139,92,246,0.35)]"
        style={{
          background: `conic-gradient(#8b5cf6, #e879f9 ${pct}%, rgba(255,255,255,0.12) ${pct}%)`,
        }}
      >
        <div className="absolute inset-[10px] rounded-full bg-[#0d0719]" />
        <div className="relative text-center">
          <IconStar className="mx-auto h-5 w-5 text-violet-300" />
          <p className="text-4xl font-extrabold leading-tight">{count > 0 ? value.toFixed(1) : '-'}</p>
          <p className="text-xs text-violet-300/70">dari 10</p>
        </div>
      </div>
      <p className="mt-3 text-xs italic text-violet-300/60">
        {count > 0 ? `dari ${count} penilaian pengguna` : 'belum ada penilaian'}
      </p>
    </div>
  )
}