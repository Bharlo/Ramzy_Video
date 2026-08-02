import MovieCard from '../components/MovieCard.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import EmptyState from './shared/EmptyState.jsx'
function Downloads() { const { downloadedMovies } = useLibrary(); return <section className="page-section"><div className="page-title"><span>Offline access</span><h1>Downloads</h1><p>Downloaded titles are tracked here after you tap Download.</p></div>{downloadedMovies.length ? <div className="movie-grid">{downloadedMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div> : <EmptyState title="No downloads yet" text="Download any movie and it will appear in this list." />}</section> }
export default Downloads
