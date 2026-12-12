
import { createClient } from '@/lib/supabase/server'
import { addGenre, deleteGenre } from '@/lib/actions/admin'
import { btnPrimary, glass, inputCls } from '@/lib/ui'
import type { Genre } from '@/lib/types'

export const instant = false

export default async function AdminGenresPage() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('genres')
    .select('id,name,slug')
    .order('name')

  if (error) {
    throw new Error(`Gagal mengambil data genre: ${error.message}`)
  }

  const genres = (data ?? []) as Genre[]

  return (
    <>
      <h1 className="mb-6 text-3xl font-extrabold tracking-tight">
        Kelola Genre
      </h1>

      <form action={addGenre} className="mb-6 flex max-w-md gap-2">
        <input
          name="name"
          required
          placeholder="Nama genre baru"
          className={inputCls}
        />
        <button className={btnPrimary}>Tambah</button>
      </form>

      <ul className={`${glass} max-w-md divide-y divide-white/10`}>
        {genres.map((g) => (
          <li
            key={g.id}
            className="flex items-center justify-between px-4 py-3"
          >
            <span>
              {g.name}{' '}
              <span className="text-xs text-violet-300/50">
                /{g.slug}
              </span>
            </span>

            <form action={deleteGenre}>
              <input type="hidden" name="id" value={g.id} />
              <button className="text-sm text-red-300 hover:text-red-200">
                Hapus
              </button>
            </form>
          </li>
        ))}
      </ul>
    </>
  )
}
