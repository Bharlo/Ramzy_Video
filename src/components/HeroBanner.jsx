import { useLibrary } from '../context/LibraryContext.jsx'
import { rememberMovie } from '../services/api.js'
import { toPath } from '../utils/router.js'

function HeroBanner({ movie }) {
  const { favorites, watchLater, toggleFavorite, toggleWatchLater, saveDownload } = useLibrary()
  const canDownload = Boolean(movie.playable && movie.downloadUrl)
  return (
    <section className="hero-banner" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,10,18,.96), rgba(7,10,18,.72) 42%, rgba(7,10,18,.18)), url(${movie.backdrop})` }}>
      <div className="hero-content">
        <span className="eyebrow">Now featured on BHARLO VD</span>
        <h1>{movie.title}</h1>
        <p>{movie.description}</p>
        <div className="meta-row"><span>{movie.year}</span><span>{movie.rating}</span><span>{movie.duration}</span><span>{movie.quality}</span><span>{movie.playable ? 'Legal full movie' : movie.score + ' score'}</span></div>
        <div className="hero-actions">
          <a className="primary-button large" href={toPath('watch/' + movie.id)} onClick={() => rememberMovie(movie)}>{movie.playable ? 'Watch now' : 'View details'}</a>
          <button className={favorites.includes(movie.id) ? 'ghost-button active' : 'ghost-button'} onClick={() => { rememberMovie(movie); toggleFavorite(movie.id) }}>Save</button>
          <button className={watchLater.includes(movie.id) ? 'ghost-button active' : 'ghost-button'} onClick={() => { rememberMovie(movie); toggleWatchLater(movie.id) }}>Watch later</button>
          {canDownload ? <a className="ghost-button" href={movie.downloadUrl} download onClick={() => { rememberMovie(movie); saveDownload(movie.id) }}>Download</a> : <a className="ghost-button" href={movie.sourceUrl} target="_blank" rel="noreferrer" onClick={() => rememberMovie(movie)}>Official page</a>}
        </div>
      </div>
    </section>
  )
}
export default HeroBanner
