import { createClient } from './server'

// Mengambil user yang sedang login (diverifikasi lewat JWT)
export async function getUser() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const claims = data?.claims
  if (!claims) return null
  return { id: claims.sub as string, email: claims.email as string | undefined }
}

export async function getRole(userId: string) {
  const supabase = await createClient()
  const { data } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .maybeSingle()
  return (data?.role as 'user' | 'admin' | undefined) ?? null
}