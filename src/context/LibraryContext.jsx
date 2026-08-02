import { createContext, useContext, useMemo } from 'react'
import { getStoredMovies } from '../services/api.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const LibraryContext = createContext(null)
const toggleItem = (items, id) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]

export function LibraryProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('bharlo-vd-favorites', [])
  const [watchLater, setWatchLater] = useLocalStorage('bharlo-vd-watch-later', [])
  const [downloads, setDownloads] = useLocalStorage('bharlo-vd-downloads', [])
  const [history, setHistory] = useLocalStorage('bharlo-vd-history', [])
  const storedMovies = getStoredMovies()

  const value = useMemo(() => ({
    favorites,
    watchLater,
    downloads,
    history,
    favoriteMovies: storedMovies.filter((movie) => favorites.includes(movie.id)),
    watchLaterMovies: storedMovies.filter((movie) => watchLater.includes(movie.id)),
    downloadedMovies: storedMovies.filter((movie) => downloads.includes(movie.id)),
    historyMovies: history.map((entry) => storedMovies.find((movie) => movie.id === entry.id)).filter(Boolean),
    toggleFavorite: (id) => setFavorites((items) => toggleItem(items, id)),
    toggleWatchLater: (id) => setWatchLater((items) => toggleItem(items, id)),
    saveDownload: (id) => setDownloads((items) => items.includes(id) ? items : [...items, id]),
    addHistory: (id) => setHistory((items) => [{ id, watchedAt: new Date().toISOString() }, ...items.filter((item) => item.id !== id)]),
    clearHistory: () => setHistory([]),
  }), [downloads, favorites, history, setDownloads, setFavorites, setHistory, setWatchLater, storedMovies, watchLater])

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
}

export const useLibrary = () => useContext(LibraryContext)
