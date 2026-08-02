import { useLibrary } from '../context/LibraryContext.jsx'
import { rememberMovie } from '../services/api.js'
import { toPath } from '../utils/router.js'

function MovieCard({ movie, compact = false }) {
  const { favorites, watchLater, toggleFavorite, toggleWatchLater, saveDownload } = useLibrary()
  const saved = favorites.includes(movie.id)
  const queued = watchLater.includes(movie.id)
  const remember = () => rememberMovie(movie)
  const canDownload = Boolean(movie.playable && movie.downloadUrl)

  return (
    <article className={compact ? 'movie-card compact' : 'movie-card'}>
      <a className="poster-link" href={toPath('details/' + movie.id)} onClick={remember} aria-label={movie.title}>
        <img src={movie.poster} alt={movie.title} />
        <span className="quality">{movie.playable ? 'Full movie' : movie.origin}</span>
      </a>
      <div className="movie-card-body">
        <div>
          <h3>{movie.title}</h3>
          <p>{movie.year} - {movie.type} - {movie.language}</p>
        </div>
        <span className="score">{movie.score}</span>
      </div>
      <div className="genre-row">{movie.genre.slice(0, 3).map((genre) => <span key={genre}>{genre}</span>)}</div>
      <div className="card-actions">
        <a className="primary-button" href={toPath('watch/' + movie.id)} onClick={remember}>{movie.playable ? 'Watch full' : 'View title'}</a>
        <button type="button" className={saved ? 'icon-button active' : 'icon-button'} onClick={() => { remember(); toggleFavorite(movie.id) }} aria-label="Save movie">S</button>
        <button type="button" className={queued ? 'icon-button active' : 'icon-button'} onClick={() => { remember(); toggleWatchLater(movie.id) }} aria-label="Watch later">L</button>
        {canDownload ? <a className="icon-button" href={movie.downloadUrl} download onClick={() => { remember(); saveDownload(movie.id) }} aria-label="Download movie">D</a> : <a className="icon-button" href={movie.sourceUrl} target="_blank" rel="noreferrer" onClick={remember} aria-label="Open official source">O</a>}
      </div>
    </article>
  )
}
export default MovieCard
