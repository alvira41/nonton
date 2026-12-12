import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { getUser } from '@/lib/supabase/auth'
import { logout } from '@/lib/actions/auth'
import { IconSearch, IconChevronDown } from './icons'
import { btnPrimary } from '@/lib/ui'
import type { Genre } from '@/lib/types'

export default async function Navbar() {
  const supabase = await createClient()
  const user = await getUser()
  const [genreRes, profileRes] = await Promise.all([
    supabase.from('genres').select('id,name,slug').order('name'),
    user
      ? supabase.from('profiles').select('username,role').eq('id', user.id).maybeSingle()
      : Promise.resolve(null),
  ])
  const genres = (genreRes.data ?? []) as Genre[]
  const profile = profileRes?.data
  const initial = (profile?.username || user?.email || '?').charAt(0).toUpperCase()
  const menuItem = 'block rounded-lg px-3 py-2 text-sm text-violet-100 hover:bg-violet-500/20'

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-[#0a0614] via-[#0a0614]/70 to-transparent">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-4">
        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            NONTON
          </span>
          FILM
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-violet-100/80 md:flex">
          <Link href="/" className="hover:text-white">Beranda</Link>
          {genres.length > 0 && (
            <div className="group relative">
              <button className="flex items-center gap-1 hover:text-white">
                Genre <IconChevronDown className="h-4 w-4" />
              </button>
              <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-[#140b26]/95 p-3 shadow-2xl backdrop-blur-xl">
                  {genres.map((g) => (
                    <Link key={g.id} href={`/genre/${g.slug}`} className={menuItem}>
                      {g.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
          {user && <Link href="/watchlist" className="hover:text-white">Watchlist</Link>}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <form action="/search" className="relative">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-300" />
            <input
              name="q"
              placeholder="Cari film"
              className="w-36 rounded-full border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm outline-none transition-all placeholder:text-violet-300/50 focus:w-56 focus:border-violet-400 md:w-44 md:focus:w-60"
            />
          </form>

          {user ? (
            <details className="group relative">
              <summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 font-bold shadow-lg shadow-violet-600/40 [&::-webkit-details-marker]:hidden">
                {initial}
              </summary>
              <div className="absolute right-0 top-full z-50 mt-3 w-48 rounded-2xl border border-white/10 bg-[#140b26]/95 p-2 shadow-2xl backdrop-blur-xl">
                <p className="truncate px-3 py-2 text-xs text-violet-300/70">{user.email}</p>
                <Link href="/profil" className={menuItem}>Profil</Link>
                <Link href="/watchlist" className={menuItem}>Watchlist</Link>
                {profile?.role === 'admin' && (
                  <Link href="/admin" className={`${menuItem} text-fuchsia-300`}>Admin</Link>
                )}
                <form action={logout}>
                  <button className={`${menuItem} w-full text-left text-red-300`}>Keluar</button>
                </form>
              </div>
            </details>
          ) : (
            <>
              <Link href="/login" className="hidden text-sm font-medium text-violet-100/80 hover:text-white sm:block">
                Masuk
              </Link>
              <Link href="/register" className={btnPrimary}>Daftar</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}