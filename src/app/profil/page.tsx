
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUser } from '@/lib/supabase/auth'
import { updateUsername } from '@/lib/actions/user'
import { btnPrimary, glass, inputCls, page } from '@/lib/ui'

export const instant = false

export default async function ProfilePage() {
  const user = await getUser()

  if (!user) {
    redirect('/login')
  }

  const supabase = await createClient()

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('username,role')
    .eq('id', user.id)
    .maybeSingle()

  if (error) {
    throw new Error(`Gagal mengambil data profil: ${error.message}`)
  }

  return (
    <div className={page}>
      <div className={`${glass} mx-auto max-w-md p-8`}>
        <h1 className="mb-6 text-3xl font-extrabold tracking-tight">
          Profil
        </h1>

        <p className="text-sm text-violet-300/70">Email</p>
        <p className="mb-4 font-medium">{user.email}</p>

        <p className="text-sm text-violet-300/70">Role</p>
        <p className="mb-6 font-medium capitalize">
          {profile?.role ?? 'user'}
        </p>

        <form action={updateUsername} className="space-y-3">
          <label className="text-sm text-violet-300/70">
            Username
          </label>

          <input
            name="username"
            defaultValue={profile?.username ?? ''}
            className={inputCls}
          />

          <button className={btnPrimary}>Simpan</button>
        </form>
      </div>
    </div>
  )
}
