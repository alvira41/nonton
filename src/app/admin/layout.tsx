
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getUser, getRole } from '@/lib/supabase/auth'
import { page } from '@/lib/ui'

export const instant = false

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getUser()

  if (!user) {
    redirect('/login')
  }

  const role = await getRole(user.id)

  if (role !== 'admin') {
    redirect('/')
  }

  const link =
    'text-sm font-medium text-violet-200/80 hover:text-white'

  return (
    <div className={page}>
      <nav className="mb-8 flex gap-6 border-b border-white/10 pb-4">
        <Link href="/admin" className={link}>
          Ringkasan
        </Link>

        <Link href="/admin/movies" className={link}>
          Film
        </Link>

        <Link href="/admin/genres" className={link}>
          Genre
        </Link>
      </nav>

      {children}
    </div>
  )
}
