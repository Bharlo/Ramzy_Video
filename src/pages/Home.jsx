import { useEffect, useState } from 'react'
import HeroBanner from '../components/HeroBanner.jsx'
import MovieCard from '../components/MovieCard.jsx'
import { categories, getHomeCatalog } from '../services/api.js'

function Home() {
  const [catalog, setCatalog] = useState({ featured: null, legalMovies: [], trendingMovies: [], trendingSeries: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    getHomeCatalog().then((items) => {
      if (active) setCatalog(items)
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [])

  const totalTitles = catalog.legalMovies.length + catalog.trendingMovies.length + catalog.trendingSeries.length

  return (
    <>
      {catalog.featured ? <HeroBanner movie={catalog.featured} /> : <section className="hero-banner empty-hero"><div className="hero-content"><span className="eyebrow">RAMZY VD</span><h1>Real movies, clean discovery.</h1><p>{loading ? 'Loading the live movie catalog...' : 'Search the catalog to load legal full movies and real global titles.'}</p><div className="hero-actions"><a className="primary-button large" href="#search">Search movies</a></div></div></section>}
      <section className="quick-search-band">
        <div>
          <span>Live catalog search</span>
          <h2>Find public-domain full movies plus real global titles from TMDB.</h2>
        </div>
        <a className="primary-button large" href="#search">Search movies</a>
      </section>
      <section className="section">
        <div className="section-heading"><div><span>Browse by market</span><h2>Popular collections</h2></div></div>
        <div className="category-grid">{categories.slice(1).map((category) => <a href={'#search/' + category} key={category}>{category}<span>Live results</span></a>)}</div>
      </section>
      <section className="section"><div className="section-heading"><div><span>Legal full movies</span><h2>Watch and download from Internet Archive</h2></div><a href="#search/Public Domain">View all</a></div>{catalog.legalMovies.length ? <div className="movie-grid">{catalog.legalMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div> : <div className="empty-state"><h2>{loading ? 'Loading movies...' : 'No full movies loaded'}</h2><p>Try Search to load more legal movie sources.</p></div>}</section>
      <section className="stats-band"><div><strong>{totalTitles || 'Live'}</strong><span>Real titles loaded</span></div><div><strong>TMDB</strong><span>Connected discovery</span></div><div><strong>IA</strong><span>Legal playback and downloads</span></div><div><strong>RV</strong><span>RAMZY VD brand</span></div></section>
      <section className="section"><div className="section-heading"><div><span>Trending movies</span><h2>Real global cinema</h2></div></div>{catalog.trendingMovies.length ? <div className="movie-grid">{catalog.trendingMovies.slice(0, 8).map((movie) => <MovieCard key={movie.id} movie={movie} compact />)}</div> : <div className="empty-state"><h2>TMDB is not responding yet</h2><p>Check the API key or use public-domain search.</p></div>}</section>
      <section className="section"><div className="section-heading"><div><span>Series</span><h2>Trending shows</h2></div></div>{catalog.trendingSeries.length ? <div className="movie-grid">{catalog.trendingSeries.slice(0, 8).map((movie) => <MovieCard key={movie.id} movie={movie} compact />)}</div> : <div className="empty-state"><h2>No series loaded yet</h2><p>Search for a show name to load real series results.</p></div>}</section>
    </>
  )
}
export default Home
