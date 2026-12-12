
import Link from 'next/link'
import { Suspense } from 'react'
import { login } from '@/lib/actions/auth'
import { btnPrimary, glass, inputCls, page } from '@/lib/ui'

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>
}) {
  const { error, message } = await searchParams

  return (
    <div className={page}>
      <div className={`${glass} mx-auto max-w-md p-8 shadow-2xl shadow-violet-900/30`}>
        <h1 className="text-3xl font-extrabold tracking-tight">Selamat datang kembali</h1>
        <p className="mb-6 mt-1 text-sm text-violet-300/70">
          Masuk untuk menonton dan menyimpan watchlist.
        </p>

        {error && (
          <p className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </p>
        )}

        {message && (
          <p className="mb-4 rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-300">
            {message}
          </p>
        )}

        <form action={login} className="space-y-4">
          <input name="email" type="email" required placeholder="Email" className={inputCls} />
          <input name="password" type="password" required placeholder="Password" className={inputCls} />
          <button className={`${btnPrimary} w-full`}>Masuk</button>
        </form>

        <p className="mt-5 text-center text-sm text-violet-300/70">
          Belum punya akun?{' '}
          <Link href="/register" className="text-fuchsia-300 underline">
            Daftar
          </Link>
        </p>
      </div>
    </div>
  )
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>
}) {
  return (
    <Suspense fallback={<div className={page}>Memuat halaman login...</div>}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  )
}
