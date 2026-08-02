const TMDB_API = 'https://api.themoviedb.org/3'
const TMDB_IMAGE = 'https://image.tmdb.org/t/p'
// TMDB browser keys are intentionally public. Keep an in-app fallback so a
// static deployment still has movie discovery when its host has no env vars.
// A host-provided VITE_TMDB_API_KEY can still override this value.
const tmdbKey = import.meta.env.VITE_TMDB_API_KEY || '7661f332741402639c8474cadb57cb75'

const fetchWithTimeout = async (url, options = {}) => {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), options.timeout || 8000)

  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } finally {
    window.clearTimeout(timeout)
  }
}

export const categories = ['All', 'Public Domain', 'Yoruba', 'Nollywood', 'American', 'Indian', 'Action', 'Romance', 'Comedy', 'Drama', 'Series']
export const movies = []

const runtimeMovieKey = 'bharlo-vd-runtime-movies'

const fallbackPoster = (title = 'BHARLO VD') =>
  `https://placehold.co/500x750/101622/eef3fb?text=${encodeURIComponent(title)}`

const fallbackBackdrop = (title = 'BHARLO VD') =>
  `https://placehold.co/1280x720/070a12/eef3fb?text=${encodeURIComponent(title)}`

const cleanText = (value, fallback = '') => {
  if (Array.isArray(value)) return value.map((item) => cleanText(item)).filter(Boolean).join(', ')
  if (typeof value === 'string') return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  return fallback
}

const safeJson = (key, fallback) => {
  try {
    return JSON.parse(sessionStorage.getItem(key) || JSON.stringify(fallback))
  } catch {
    return fallback
  }
}

export const rememberMovie = (movie) => {
  if (!movie || typeof sessionStorage === 'undefined') return
  const current = safeJson(runtimeMovieKey, [])
  const next = [movie, ...current.filter((item) => item.id !== movie.id)].slice(0, 120)
  sessionStorage.setItem(runtimeMovieKey, JSON.stringify(next))
}

export const getStoredMovies = () => {
  if (typeof sessionStorage === 'undefined') return []
  return safeJson(runtimeMovieKey, [])
}

export const getMovieById = (id) => getStoredMovies().find((movie) => movie.id === id)

const tmdb = async (path, params = {}) => {
  if (!tmdbKey) return null
  const search = new URLSearchParams({ api_key: tmdbKey, language: 'en-US', ...params })
  const response = await fetchWithTimeout(`${TMDB_API}${path}?${search}`)
  if (!response.ok) return null
  return response.json()
}

const mapTmdbMovie = (item, mediaType = item.media_type) => {
  const type = mediaType === 'tv' || item.name ? 'Series' : 'Movie'
  const title = item.title || item.name || item.original_title || item.original_name || 'Untitled'
  const release = item.release_date || item.first_air_date || ''
  const tmdbId = item.id

  return {
    id: `tmdb-${type.toLowerCase()}-${tmdbId}`,
    tmdbId,
    title,
    type,
    year: Number(release.slice(0, 4)) || 'New',
    rating: 'TMDB',
    score: item.vote_average ? Number(item.vote_average.toFixed(1)) : 'New',
    duration: type === 'Series' ? 'Series details' : 'Movie details',
    genre: [type, 'TMDB'],
    origin: 'The Movie Database',
    language: (item.original_language || 'multi').toUpperCase(),
    quality: 'HD',
    description: item.overview || 'Real movie information from The Movie Database.',
    cast: ['TMDB catalog'],
    poster: item.poster_path ? `${TMDB_IMAGE}/w500${item.poster_path}` : fallbackPoster(title),
    backdrop: item.backdrop_path ? `${TMDB_IMAGE}/w1280${item.backdrop_path}` : fallbackBackdrop(title),
    video: '',
    sourceUrl: `https://www.themoviedb.org/${type === 'Series' ? 'tv' : 'movie'}/${tmdbId}`,
    downloadUrl: '',
    playable: false,
    external: true,
  }
}

const archiveSearchTerms = {
  '': 'collection:feature_films',
  All: 'collection:feature_films',
  'Public Domain': 'collection:feature_films',
  Yoruba: 'yoruba OR nigeria OR nollywood',
  Nollywood: 'nollywood OR nigeria',
  American: 'american OR hollywood',
  Indian: 'india OR hindi OR bollywood',
  Action: 'action',
  Romance: 'romance',
  Comedy: 'comedy',
  Drama: 'drama',
  Series: 'serial OR episode',
}

const pickPlayableFile = (files = []) => files.find((file) => {
  const name = (file.name || '').toLowerCase()
  const format = (file.format || '').toLowerCase()
  return name.endsWith('.mp4') || format.includes('mpeg4') || format.includes('h.264')
})

const mapArchiveMovie = (item, metadata) => {
  const file = pickPlayableFile(metadata.files)
  if (!file) return null

  const identifier = metadata.metadata?.identifier || item.identifier
  const encodedIdentifier = encodeURIComponent(identifier)
  const filePath = file.name.split('/').map(encodeURIComponent).join('/')
  const title = cleanText(metadata.metadata?.title || item.title, 'Public-domain movie')
  const year = Number(String(metadata.metadata?.date || item.date || '').slice(0, 4)) || 'Classic'
  const description = cleanText(
    metadata.metadata?.description || item.description,
    'A legal public-domain or archived film available for full playback and download.',
  )

  return {
    id: `ia-${identifier}`,
    archiveIdentifier: identifier,
    title,
    type: 'Movie',
    year,
    rating: 'Public',
    score: 'Legal',
    duration: cleanText(metadata.metadata?.runtime, 'Full movie'),
    genre: ['Public Domain', 'Internet Archive'],
    origin: 'Internet Archive',
    language: cleanText(metadata.metadata?.language, 'Multiple'),
    quality: (file.format || '').toLowerCase().includes('h.264') ? 'HD' : 'SD',
    description,
    cast: [cleanText(metadata.metadata?.creator, 'Internet Archive')],
    poster: `https://archive.org/services/img/${encodedIdentifier}`,
    backdrop: `https://archive.org/services/img/${encodedIdentifier}`,
    video: `https://archive.org/download/${encodedIdentifier}/${filePath}`,
    downloadUrl: `https://archive.org/download/${encodedIdentifier}/${filePath}`,
    sourceUrl: `https://archive.org/details/${encodedIdentifier}`,
    playable: true,
  }
}

export const searchInternetArchiveMovies = async (query = '') => {
  const archiveTerm = archiveSearchTerms[query] || query || archiveSearchTerms.All
  const params = new URLSearchParams()
  params.set('q', `(${archiveTerm}) AND mediatype:movies`)
  params.append('fl[]', 'identifier')
  params.append('fl[]', 'title')
  params.append('fl[]', 'description')
  params.append('fl[]', 'date')
  params.set('rows', '16')
  params.set('page', '1')
  params.set('output', 'json')

  const response = await fetchWithTimeout(`https://archive.org/advancedsearch.php?${params}`)
  if (!response.ok) return []
  const data = await response.json()
  const docs = data.response?.docs || []
  const moviesWithFiles = await Promise.all(docs.slice(0, 10).map(async (doc) => {
    try {
      const metaResponse = await fetchWithTimeout(`https://archive.org/metadata/${encodeURIComponent(doc.identifier)}`)
      if (!metaResponse.ok) return null
      const metadata = await metaResponse.json()
      return mapArchiveMovie(doc, metadata)
    } catch {
      return null
    }
  }))

  const legalMovies = moviesWithFiles.filter(Boolean)
  legalMovies.forEach(rememberMovie)
  return legalMovies
}

export const getTrendingTmdb = async (mediaType = 'movie') => {
  const data = await tmdb(`/trending/${mediaType}/week`)
  const items = data?.results || []
  const mapped = items.slice(0, 12).map((item) => mapTmdbMovie(item, mediaType))
  mapped.forEach(rememberMovie)
  return mapped
}

export const searchTmdbMovies = async (query = '') => {
  if (!query.trim()) return getTrendingTmdb('movie')
  const data = await tmdb('/search/multi', { query, include_adult: 'false' })
  const mapped = (data?.results || [])
    .filter((item) => ['movie', 'tv'].includes(item.media_type))
    .slice(0, 14)
    .map((item) => mapTmdbMovie(item))
  mapped.forEach(rememberMovie)
  return mapped
}

export const searchAllMovies = async (query = '') => {
  const [legalResults, tmdbResults] = await Promise.all([
    searchInternetArchiveMovies(query).catch(() => []),
    searchTmdbMovies(query).catch(() => []),
  ])
  return [...legalResults, ...tmdbResults]
}

export const getHomeCatalog = async () => {
  const [legalMovies, trendingMovies, trendingSeries] = await Promise.all([
    searchInternetArchiveMovies('Public Domain').catch(() => []),
    getTrendingTmdb('movie').catch(() => []),
    getTrendingTmdb('tv').catch(() => []),
  ])
  const featured = legalMovies[0] || trendingMovies[0] || trendingSeries[0] || null
  return { featured, legalMovies, trendingMovies, trendingSeries }
}

export const fetchMovieById = async (id) => {
  const stored = getMovieById(id)
  if (stored) return stored

  if (id?.startsWith('ia-')) {
    const identifier = id.replace(/^ia-/, '')
    const metaResponse = await fetchWithTimeout(`https://archive.org/metadata/${encodeURIComponent(identifier)}`)
    if (!metaResponse.ok) return null
    const metadata = await metaResponse.json()
    const movie = mapArchiveMovie({ identifier }, metadata)
    if (movie) rememberMovie(movie)
    return movie
  }

  const tmdbMatch = /^tmdb-(movie|series)-(\d+)$/.exec(id || '')
  if (tmdbMatch) {
    const mediaType = tmdbMatch[1] === 'series' ? 'tv' : 'movie'
    const data = await tmdb(`/${mediaType}/${tmdbMatch[2]}`)
    if (!data) return null
    const movie = mapTmdbMovie(data, mediaType)
    rememberMovie(movie)
    return movie
  }

  return null
}
