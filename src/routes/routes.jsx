import Home from '../pages/Home.jsx'
import Movies from '../pages/Movies.jsx'
import TVShows from '../pages/TVShows.jsx'
import MovieDetails from '../pages/MovieDetails.jsx'
import WatchMovie from '../pages/WatchMovie.jsx'
import Search from '../pages/Search.jsx'
import Login from '../pages/Login.jsx'
import Register from '../pages/Register.jsx'
import Favorites from '../pages/Favorites.jsx'
import WatchLater from '../pages/WatchLater.jsx'
import Downloads from '../pages/Downloads.jsx'
import History from '../pages/History.jsx'
import Profile from '../pages/Profile.jsx'
import Settings from '../pages/Settings.jsx'

export const routes = [
  { path: 'home', label: 'Home', component: Home },
  { path: 'movies', label: 'Movies', component: Movies },
  { path: 'tv', label: 'TV Shows', component: TVShows },
  { path: 'details', component: MovieDetails },
  { path: 'watch', component: WatchMovie },
  { path: 'search', label: 'Search', component: Search },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'favorites', component: Favorites },
  { path: 'watch-later', component: WatchLater },
  { path: 'downloads', component: Downloads },
  { path: 'history', component: History },
  { path: 'profile', component: Profile },
  { path: 'settings', component: Settings },
]
