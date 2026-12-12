
import type { Metadata } from 'next'
import { Suspense } from 'react'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'NontonFilm',
  description: 'Nonton film berdasarkan genre, lengkap dengan deskripsi dan rating.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="antialiased">
        <Suspense
          fallback={
            <header className="fixed inset-x-0 top-0 z-40 bg-[#0a0614] px-4 py-5">
              <div className="mx-auto max-w-7xl text-xl font-extrabold text-violet-400">
                NONTON FILM
              </div>
            </header>
          }
        >
          <Navbar />
        </Suspense>

        <main>{children}</main>
      </body>
    </html>
  )
}
