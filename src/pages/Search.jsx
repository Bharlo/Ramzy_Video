import { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { categories, searchAllMovies } from '../services/api.js'

function Search({ route }) {
  const [query, setQuery] = useState(route.id || '')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    searchAllMovies(query).then((items) => {
      if (active) setResults(items)
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [query])

  return (
    <section className="page-section">
      <div className="page-title"><span>Global discovery</span><h1>Search real movies</h1><p>Public-domain results can be watched and downloaded legally. TMDB results open official discovery pages.</p></div>
      <SearchBar value={query} onChange={setQuery} placeholder="Try Yoruba, Nollywood, Indian, action, romance, Lagos, Seoul..." />
      <div className="filter-row">{categories.map((category) => <button key={category} type="button" className={query === category || (!query && category === 'All') ? 'active' : ''} onClick={() => setQuery(category === 'All' ? '' : category)}>{category}</button>)}</div>
      <div className="results-meta"><strong>{results.length}</strong><span>{loading ? 'Searching live catalogs...' : 'results available'}</span></div>
      {results.length ? <div className="movie-grid search-results">{results.map((movie) => <MovieCard key={movie.id} movie={movie} compact />)}</div> : <div className="empty-state"><h2>{loading ? 'Searching...' : 'No results found'}</h2><p>Try another title, genre, or country.</p></div>}
    </section>
  )
}
export default Search
