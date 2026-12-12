
import Link from 'next/link'
import { Suspense } from 'react'
import { register } from '@/lib/actions/auth'
import { btnPrimary, glass, inputCls, page } from '@/lib/ui'

async function RegisterContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  return (
    <div className={page}>
      <div className={`${glass} mx-auto max-w-md p-8 shadow-2xl shadow-violet-900/30`}>
        <h1 className="text-3xl font-extrabold tracking-tight">Buat akun</h1>
        <p className="mb-6 mt-1 text-sm text-violet-300/70">
          Gratis, hanya butuh satu menit.
        </p>

        {error && (
          <p className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </p>
        )}

        <form action={register} className="space-y-4">
          <input name="username" required placeholder="Username" className={inputCls} />
          <input name="email" type="email" required placeholder="Email" className={inputCls} />
          <input
            name="password"
            type="password"
            required
            minLength={6}
            placeholder="Password (min.6 karakter)"
            className={inputCls}
          />
          <button className={`${btnPrimary} w-full`}>Daftar</button>
        </form>

        <p className="mt-5 text-center text-sm text-violet-300/70">
          Sudah punya akun?{' '}
          <Link href="/login" className="text-fuchsia-300 underline">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  )
}

export default function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  return (
    <Suspense fallback={<div className={page}>Memuat halaman registrasi...</div>}>
      <RegisterContent searchParams={searchParams} />
    </Suspense>
  )
}
