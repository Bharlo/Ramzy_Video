import MovieCard from '../components/MovieCard.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import EmptyState from './shared/EmptyState.jsx'
function WatchLater() { const { watchLaterMovies } = useLibrary(); return <section className="page-section"><div className="page-title"><span>Queue</span><h1>Watch later</h1><p>Movies and shows you plan to watch next.</p></div>{watchLaterMovies.length ? <div className="movie-grid">{watchLaterMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div> : <EmptyState title="Your queue is empty" text="Add titles with the Watch later button." />}</section> }
export default WatchLater
