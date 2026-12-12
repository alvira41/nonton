import { createClient } from '@/lib/supabase/server'
import { glass } from '@/lib/ui'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabase = await createClient()
  const count = (table: string) =>
    supabase.from(table).select('*', { count: 'exact', head: true })
  const [movies, genres, users] = await Promise.all([
    count('movies'),
    count('genres'),
    count('profiles'),
  ])

  const stats = [
    { label: 'Film', value: movies.count ?? 0 },
    { label: 'Genre', value: genres.count ?? 0 },
    { label: 'Pengguna', value: users.count ?? 0 },
  ]

  return (
    <>
      <h1 className="mb-6 text-3xl font-extrabold tracking-tight">Ringkasan</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className={`${glass} p-6`}>
            <p className="text-sm text-violet-300/70">{s.label}</p>
            <p className="mt-1 bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-4xl font-extrabold text-transparent">
              {s.value}
            </p>
          </div>
        ))}
      </div>
    </>
  )
}