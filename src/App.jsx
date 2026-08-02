import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Loader from './components/Loader.jsx'
import { LibraryProvider } from './context/LibraryContext.jsx'
import { routes } from './routes/routes.jsx'
import NotFound from './pages/NotFound.jsx'
import { getRoute } from './utils/router.js'

function App() {
  const [route, setRoute] = useState(() => getRoute(window.location.hash))
  const [loading, setLoading] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('bharlo-vd-theme') || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('bharlo-vd-theme', theme)
  }, [theme])

  useEffect(() => {
    const onHashChange = () => {
      setLoading(true)
      setRoute(getRoute(window.location.hash))
      window.scrollTo({ top: 0, behavior: 'smooth' })
      window.setTimeout(() => setLoading(false), 240)
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const match = routes.find((item) => item.path === route.page)
  const Page = match?.component || NotFound

  return (
    <LibraryProvider>
      <div className="app-shell">
        <Navbar activePage={route.page} theme={theme} onThemeChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
        <div className="content-shell">
          {loading && <Loader />}
          <main>
            <Page route={route} />
          </main>
          <Footer />
        </div>
      </div>
    </LibraryProvider>
  )
}

export default App
