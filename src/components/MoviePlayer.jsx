import { useEffect } from 'react'
import { useLibrary } from '../context/LibraryContext.jsx'

function MoviePlayer({ movie }) {
  const { addHistory, saveDownload } = useLibrary()

  useEffect(() => {
    if (movie?.id) addHistory(movie.id)
  }, [movie?.id])

  if (!movie) return null

  if (!movie.playable) {
    return (
      <section className="player-wrap">
        <div className="source-preview" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,10,18,.95), rgba(7,10,18,.5)), url(${movie.backdrop || movie.poster})` }}>
          <span className="eyebrow">Official catalog title</span>
          <h1>{movie.title}</h1>
          <p>{movie.description}</p>
          <a className="primary-button large" href={movie.sourceUrl} target="_blank" rel="noreferrer">Open official page</a>
        </div>
      </section>
    )
  }

  return (
    <section className="player-wrap">
      <video className="movie-player" controls poster={movie.backdrop || movie.poster} src={movie.video} preload="metadata">
        <track kind="captions" label="English" />
      </video>
      <div className="player-info">
        <div>
          <span className="eyebrow">Legal full movie</span>
          <h1>{movie.title}</h1>
          <p>{movie.description}</p>
          {movie.sourceUrl && <a className="ghost-button source-link" href={movie.sourceUrl} target="_blank" rel="noreferrer">View source</a>}
        </div>
        <div className="player-actions">
          <span className="quality">{movie.quality}</span>
          <a className="primary-button" href={movie.downloadUrl} download onClick={() => saveDownload(movie.id)}>Download</a>
        </div>
      </div>
    </section>
  )
}
export default MoviePlayer
