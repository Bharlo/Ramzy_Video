import { useEffect, useState } from 'react'
import MoviePlayer from '../components/MoviePlayer.jsx'
import MovieCard from '../components/MovieCard.jsx'
import { fetchMovieById, rememberMovie, searchAllMovies } from '../services/api.js'

function WatchMovie({ route }) {
  const [movie, setMovie] = useState(null)
  const [upNext, setUpNext] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    fetchMovieById(route.id).then((current) => {
      if (!active) return
      setMovie(current)
      if (current) {
        rememberMovie(current)
        searchAllMovies(current.genre[0] || current.title).then((items) => {
          if (active) setUpNext(items.filter((item) => item.id !== current.id).slice(0, 4))
        })
      }
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [route.id])

  if (!movie) return <section className="page-section"><h1>{loading ? 'Loading player...' : 'Movie not found'}</h1><p>Use Search to load a real movie source.</p></section>

  return <>
    <MoviePlayer movie={movie} />
    <section className="section"><div className="section-heading"><div><span>Up next</span><h2>Continue watching</h2></div></div>{upNext.length ? <div className="movie-grid">{upNext.map((item) => <MovieCard key={item.id} movie={item} compact />)}</div> : <div className="empty-state"><h2>More titles loading</h2><p>Search to discover more related movies.</p></div>}</section>
  </>
}
export default WatchMovie
