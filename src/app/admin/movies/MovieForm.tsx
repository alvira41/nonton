import Link from 'next/link'
import { addMovie, updateMovie } from '@/lib/actions/admin'
import { btnPrimary, glass, inputCls } from '@/lib/ui'
import type { Genre } from '@/lib/types'

export type MovieFormInitial = {
  id: string
  title: string
  description: string | null
  poster_url: string | null
  backdrop_url: string | null
  tagline: string | null
  cast_names: string | null
  creator: string | null
  age_rating: string | null
  trailer_url: string | null
  photos: string[] | null
  release_year: number | null
  duration_minutes: number | null
  video_url: string | null
  genre_ids: number[]
}

export default function MovieForm({
  genres,
  initial,
}: {
  genres: Genre[]
  initial?: MovieFormInitial
}) {
  const isEdit = !!initial
  const gset = new Set(initial?.genre_ids ?? [])

  return (
    <form action={isEdit ? updateMovie : addMovie} className={`${glass} max-w-2xl space-y-3 p-6`}>
      {isEdit && <input type="hidden" name="id" value={initial.id} />}
      <input name="title" required placeholder="Judul" className={inputCls} defaultValue={initial?.title ?? ''} />
      <textarea name="description" rows={3} placeholder="Sinopsis" className={inputCls} defaultValue={initial?.description ?? ''} />
      <input name="tagline" placeholder="Tagline (kalimat singkat di bawah halaman)" className={inputCls} defaultValue={initial?.tagline ?? ''} />
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="cast_names" placeholder="Pemeran (pisahkan dengan koma)" className={inputCls} defaultValue={initial?.cast_names ?? ''} />
        <input name="creator" placeholder="Kreator / sutradara" className={inputCls} defaultValue={initial?.creator ?? ''} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <input name="release_year" type="number" placeholder="Tahun rilis" className={inputCls} defaultValue={initial?.release_year ?? ''} />
        <input name="duration_minutes" type="number" placeholder="Durasi (menit)" className={inputCls} defaultValue={initial?.duration_minutes ?? ''} />
        <input name="age_rating" placeholder="Usia (PG, 13+, ...)" className={inputCls} defaultValue={initial?.age_rating ?? ''} />
      </div>
      <input name="poster_url" placeholder="URL poster (portrait)" className={inputCls} defaultValue={initial?.poster_url ?? ''} />
      <input name="backdrop_url" placeholder="URL backdrop (gambar lebar untuk banner)" className={inputCls} defaultValue={initial?.backdrop_url ?? ''} />
      <input name="video_url" placeholder="URL embed video (https://www.youtube.com/embed/...)" className={inputCls} defaultValue={initial?.video_url ?? ''} />
      <input name="trailer_url" placeholder="URL trailer (opsional)" className={inputCls} defaultValue={initial?.trailer_url ?? ''} />
      <textarea name="photos" rows={3} placeholder="URL foto galeri, satu URL per baris" className={inputCls} defaultValue={(initial?.photos ?? []).join('\n')} />
      <fieldset>
        <legend className="mb-2 text-sm text-violet-300/70">Genre</legend>
        <div className="flex flex-wrap gap-4">
          {genres.map((g) => (
            <label key={g.id} className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="genres" value={g.id} className="accent-violet-500" defaultChecked={gset.has(g.id)} /> {g.name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap gap-3">
        <button className={btnPrimary} type="submit">{isEdit ? 'Simpan perubahan' : 'Simpan film'}</button>
        <Link href="/admin/movies" className="rounded-lg border border-white/10 px-4 py-2 text-sm text-violet-200 hover:bg-white/5">Batal</Link>
      </div>
    </form>
  )
}
