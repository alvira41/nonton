'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get('email') ?? ''),
    password: String(formData.get('password') ?? ''),
  })
  if (error) redirect('/login?error=' + encodeURIComponent('Email atau password salah'))
  revalidatePath('/', 'layout')
  redirect('/')
}

export async function register(formData: FormData) {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email: String(formData.get('email') ?? ''),
    password: String(formData.get('password') ?? ''),
    options: { data: { username: String(formData.get('username') ?? '') } },
  })
  if (error) redirect('/register?error=' + encodeURIComponent(error.message))
  if (data.session) {
    revalidatePath('/', 'layout')
    redirect('/')
  }
  redirect(
    '/login?message=' +
      encodeURIComponent('Pendaftaran berhasil. Cek email untuk konfirmasi, lalu login.')
  )
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/')
}