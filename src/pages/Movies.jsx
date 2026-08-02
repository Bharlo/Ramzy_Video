import { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard.jsx'
import { categories, searchAllMovies } from '../services/api.js'

function Movies() {
  const [filter, setFilter] = useState('All')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    searchAllMovies(filter === 'All' ? '' : filter).then((results) => {
      if (active) setItems(results.filter((movie) => movie.type === 'Movie'))
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [filter])

  return (
    <section className="page-section">
      <div className="page-title"><span>Movie library</span><h1>Real cinema collection</h1><p>Browse real public-domain movies for full playback and real global movie listings from TMDB.</p></div>
      <div className="filter-row">{categories.slice(0, 10).map((category) => <button key={category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)} type="button">{category}</button>)}</div>
      <div className="results-meta"><strong>{items.length}</strong><span>{loading ? 'Loading real movies...' : 'movies available'}</span></div>
      {items.length ? <div className="movie-grid">{items.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div> : <div className="empty-state"><h2>{loading ? 'Loading...' : 'No movies found'}</h2><p>Try another category or search term.</p></div>}
    </section>
  )
}
export default Movies
