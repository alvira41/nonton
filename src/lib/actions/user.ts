'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { getUser } from '@/lib/supabase/auth'

export async function rateMovie(movieId: string, score: number, slug: string) {
  const user = await getUser()
  if (!user) redirect('/login')
  if (!Number.isInteger(score) || score < 1 || score > 10) return

  const supabase = await createClient()
  await supabase.from('ratings').upsert({ user_id: user.id, movie_id: movieId, score })
  revalidatePath(`/movie/${slug}`)
}

export async function toggleWatchlist(movieId: string, slug: string, inList: boolean) {
  const user = await getUser()
  if (!user) redirect('/login')

  const supabase = await createClient()
  if (inList) {
    await supabase.from('watchlist').delete().eq('movie_id', movieId).eq('user_id', user.id)
  } else {
    await supabase.from('watchlist').upsert({ user_id: user.id, movie_id: movieId })
  }
  revalidatePath(`/movie/${slug}`)
  revalidatePath('/watchlist')
}

export async function updateUsername(formData: FormData) {
  const user = await getUser()
  if (!user) redirect('/login')

  const supabase = await createClient()
  await supabase
    .from('profiles')
    .update({ username: String(formData.get('username') ?? '').trim() })
    .eq('id', user.id)
  revalidatePath('/profile')
}