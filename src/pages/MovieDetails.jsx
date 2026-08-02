import { useEffect, useState } from 'react'
import { useLibrary } from '../context/LibraryContext.jsx'
import { fetchMovieById, rememberMovie, searchAllMovies } from '../services/api.js'
import { toPath } from '../utils/router.js'
import MovieCard from '../components/MovieCard.jsx'

function MovieDetails({ route }) {
  const [movie, setMovie] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const { favorites, watchLater, toggleFavorite, toggleWatchLater, saveDownload } = useLibrary()

  useEffect(() => {
    let active = true
    setLoading(true)
    fetchMovieById(route.id).then((current) => {
      if (!active) return
      setMovie(current)
      if (current) {
        rememberMovie(current)
        searchAllMovies(current.genre[0] || current.title).then((items) => {
          if (active) setRelated(items.filter((item) => item.id !== current.id).slice(0, 4))
        })
      }
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [route.id])

  if (!movie) return <section className="page-section"><h1>{loading ? 'Loading movie...' : 'Movie not found'}</h1><p>Search again to load this movie source.</p></section>

  const canDownload = Boolean(movie.playable && movie.downloadUrl)

  return <>
    <section className="details-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgba(7,10,18,.98), rgba(7,10,18,.70), rgba(7,10,18,.24)), url(' + movie.backdrop + ')' }}>
      <img src={movie.poster} alt={movie.title} />
      <div>
        <span className="eyebrow">{movie.type} - {movie.quality} - {movie.origin}</span>
        <h1>{movie.title}</h1>
        <p>{movie.description}</p>
        <div className="meta-row"><span>{movie.year}</span><span>{movie.rating}</span><span>{movie.duration}</span><span>{movie.language}</span><span>{movie.playable ? 'Full movie available' : 'Official listing'}</span></div>
        <div className="hero-actions">
          <a className="primary-button large" href={toPath('watch/' + movie.id)}>{movie.playable ? 'Watch full movie' : 'View official page'}</a>
          {canDownload ? <a className="ghost-button" href={movie.downloadUrl} download onClick={() => saveDownload(movie.id)}>Download</a> : <a className="ghost-button" href={movie.sourceUrl} target="_blank" rel="noreferrer">Official page</a>}
          <button className={favorites.includes(movie.id) ? 'ghost-button active' : 'ghost-button'} onClick={() => toggleFavorite(movie.id)}>Save</button>
          <button className={watchLater.includes(movie.id) ? 'ghost-button active' : 'ghost-button'} onClick={() => toggleWatchLater(movie.id)}>Watch later</button>
        </div>
      </div>
    </section>
    <section className="section split"><div><h2>Cast / Source</h2><p>{movie.cast.join(', ')}</p></div><div><h2>Genres</h2><p>{movie.genre.join(', ')}</p></div><div><h2>Language</h2><p>{movie.language}</p></div></section>
    <section className="section"><div className="section-heading"><div><span>More like this</span><h2>Related picks</h2></div></div>{related.length ? <div className="movie-grid">{related.map((item) => <MovieCard key={item.id} movie={item} compact />)}</div> : <div className="empty-state"><h2>Related titles loading</h2><p>Search to discover more movies like this.</p></div>}</section>
  </>
}
export default MovieDetails
