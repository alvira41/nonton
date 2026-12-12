
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { page } from '@/lib/ui'

export const instant = false

function toEmbedUrl(raw: string): string {
  const url = raw.trim()

  try {
    const u = new URL(url)

    if (u.hostname === 'youtu.be') {
      const id = u.pathname.slice(1)
      return id ? `https://www.youtube.com/embed/${id}` : url
    }

    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v')
      if (v) return `https://www.youtube.com/embed/${v}`

      if (u.pathname.startsWith('/embed/')) return url
    }
  } catch {
    return url
  }

  return url
}

export default async function WatchPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: movie, error: movieError } = await supabase
    .from('movies')
    .select('id,title,slug')
    .eq('slug', slug)
    .maybeSingle()

  if (movieError) {
    throw new Error(`Gagal mengambil data film: ${movieError.message}`)
  }

  if (!movie) notFound()

  const { data: video, error: videoError } = await supabase
    .from('movie_videos')
    .select('video_url')
    .eq('movie_id', movie.id)
    .maybeSingle()

  if (videoError) {
    throw new Error(`Gagal mengambil video film: ${videoError.message}`)
  }

  const src = video?.video_url
    ? toEmbedUrl(video.video_url)
    : null

  return (
    <div className={page}>
      <Link
        href={`/movie/${movie.slug}`}
        className="text-sm text-violet-300/70 hover:text-white"
      >
        ← Kembali ke detail
      </Link>

      <h1 className="mb-6 mt-2 text-3xl font-extrabold tracking-tight">
        {movie.title}
      </h1>

      {src ? (
        <div className="aspect-video overflow-hidden rounded-3xl bg-black shadow-2xl shadow-violet-900/50 ring-1 ring-white/10">
          <iframe
            src={src}
            title={movie.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : (
        <p className="text-violet-300/70">
          Video untuk film ini belum tersedia.
        </p>
      )}
    </div>
  )
}
