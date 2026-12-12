export type Genre = { id: number; name: string; slug: string }

export type Movie = {
  id: string
  title: string
  slug: string
  description: string | null
  poster_url: string | null
  backdrop_url: string | null
  tagline: string | null
  cast_names: string | null
  creator: string | null
  age_rating: string | null
  trailer_url: string | null
  photos: string[] | null
  release_year: number | null
  duration_minutes: number | null
  avg_rating: number
  rating_count: number
}