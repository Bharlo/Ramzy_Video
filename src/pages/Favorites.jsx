import MovieCard from '../components/MovieCard.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import EmptyState from './shared/EmptyState.jsx'
function Favorites() { const { favoriteMovies } = useLibrary(); return <section className="page-section"><div className="page-title"><span>Saved movies</span><h1>Your favorites</h1><p>Everything you saved is kept here on this browser.</p></div>{favoriteMovies.length ? <div className="movie-grid">{favoriteMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div> : <EmptyState title="No saved movies yet" text="Use the Save button on any movie to build your personal library." />}</section> }
export default Favorites
