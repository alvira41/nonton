'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { getUser, getRole } from '@/lib/supabase/auth'
import { slugify } from '@/lib/utils'

async function requireAdmin() {
  const user = await getUser()
  if (!user) redirect('/login')
  if ((await getRole(user.id)) !== 'admin') redirect('/')
  return createClient()
}

export async function addGenre(formData: FormData) {
  const supabase = await requireAdmin()
  const name = String(formData.get('name') ?? '').trim()
  if (!name) return
  await supabase.from('genres').insert({ name, slug: slugify(name) })
  revalidatePath('/', 'layout')
}

export async function deleteGenre(formData: FormData) {
  const supabase = await requireAdmin()
  await supabase.from('genres').delete().eq('id', Number(formData.get('id')))
  revalidatePath('/', 'layout')
}

export async function addMovie(formData: FormData) {
  const supabase = await requireAdmin()
  const text = (key: string) => String(formData.get(key) ?? '').trim() || null
  const title = text('title')
  if (!title) redirect('/admin/movies')

  const { data: movie, error } = await supabase
    .from('movies')
    .insert({
      title,
      slug: slugify(title),
      description: text('description'),
      poster_url: text('poster_url'),
      backdrop_url: text('backdrop_url'),
      tagline: text('tagline'),
      cast_names: text('cast_names'),
      creator: text('creator'),
      age_rating: text('age_rating'),
      trailer_url: text('trailer_url'),
      photos: String(formData.get('photos') ?? '')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      release_year: Number(formData.get('release_year')) || null,
      duration_minutes: Number(formData.get('duration_minutes')) || null,
    })
    .select('id')
    .single()
  if (error || !movie) redirect('/admin/movies')

  const videoUrl = text('video_url')
  if (videoUrl) {
    await supabase.from('movie_videos').insert({ movie_id: movie.id, video_url: videoUrl })
  }

  const genreIds = formData.getAll('genres').map(Number).filter((n) => !Number.isNaN(n))
  if (genreIds.length) {
    await supabase
      .from('movie_genres')
      .insert(genreIds.map((genre_id) => ({ movie_id: movie.id, genre_id })))
  }
  revalidatePath('/', 'layout')
  redirect('/admin/movies')
}

export async function updateMovie(formData: FormData) {
  const supabase = await requireAdmin()
  const id = String(formData.get('id') ?? '')
  const text = (key: string) => String(formData.get(key) ?? '').trim() || null
  const title = text('title')
  if (!id || !title) redirect('/admin/movies')

  const { error } = await supabase
    .from('movies')
    .update({
      title,
      slug: slugify(title),
      description: text('description'),
      poster_url: text('poster_url'),
      backdrop_url: text('backdrop_url'),
      tagline: text('tagline'),
      cast_names: text('cast_names'),
      creator: text('creator'),
      age_rating: text('age_rating'),
      trailer_url: text('trailer_url'),
      photos: String(formData.get('photos') ?? '')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      release_year: Number(formData.get('release_year')) || null,
      duration_minutes: Number(formData.get('duration_minutes')) || null,
    })
    .eq('id', id)
  if (error) redirect('/admin/movies')

  const videoUrl = text('video_url')
  await supabase.from('movie_videos').delete().eq('movie_id', id)
  if (videoUrl) {
    await supabase.from('movie_videos').insert({ movie_id: id, video_url: videoUrl })
  }

  const genreIds = formData.getAll('genres').map(Number).filter((n) => !Number.isNaN(n))
  await supabase.from('movie_genres').delete().eq('movie_id', id)
  if (genreIds.length) {
    await supabase.from('movie_genres').insert(genreIds.map((genre_id) => ({ movie_id: id, genre_id })))
  }
  revalidatePath('/', 'layout')
  redirect('/admin/movies')
}

export async function deleteMovie(formData: FormData) {
  const supabase = await requireAdmin()
  await supabase.from('movies').delete().eq('id', String(formData.get('id')))
  revalidatePath('/', 'layout')
}
