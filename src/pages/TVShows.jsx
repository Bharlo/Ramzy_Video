import { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard.jsx'
import { getTrendingTmdb, searchAllMovies } from '../services/api.js'

function TVShows() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    Promise.all([getTrendingTmdb('tv'), searchAllMovies('Series')]).then(([trending, search]) => {
      if (active) setItems([...trending, ...search.filter((movie) => movie.type === 'Series')])
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [])

  return <section className="page-section"><div className="page-title"><span>Series shelf</span><h1>Real TV shows and series</h1><p>Browse real series listings from the connected movie catalog.</p></div>{items.length ? <div className="movie-grid">{items.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div> : <div className="empty-state"><h2>{loading ? 'Loading series...' : 'No series loaded'}</h2><p>Use Search to find a specific show.</p></div>}</section>
}
export default TVShows
