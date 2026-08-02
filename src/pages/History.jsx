import MovieCard from '../components/MovieCard.jsx'
import { useLibrary } from '../context/LibraryContext.jsx'
import EmptyState from './shared/EmptyState.jsx'
function History() { const { historyMovies, clearHistory } = useLibrary(); return <section className="page-section"><div className="page-title row-title"><div><span>Viewing activity</span><h1>Watch history</h1><p>Titles you opened in the player appear here automatically.</p></div>{historyMovies.length > 0 && <button className="ghost-button" onClick={clearHistory}>Clear history</button>}</div>{historyMovies.length ? <div className="movie-grid">{historyMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div> : <EmptyState title="No history yet" text="Start watching a movie to populate your history." />}</section> }
export default History
