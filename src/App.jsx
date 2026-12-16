import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { LanguageProvider } from './i18n'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Footer from './components/Footer'
import InnovationCompetitionPage from './pages/InnovationCompetitionPage'
import ProceedingPage from './pages/ProceedingPage'
import InternationalSeminarPage from './pages/InternationalSeminarPage'
import GreenYouthPage from './pages/GreenYouthPage'
import MSMEPage from './pages/MSMEPage'
import NewsPage from './pages/NewsPage'
import NewsDetailPage from './pages/NewsDetailPage'
import AwardsPage from './pages/AwardsPage'
import AdminPage from './pages/AdminPage'
import PosterArchivePage from './pages/PosterArchivePage'

function HomePage({ theme }) {
  return (
    <div className={`min-h-screen relative overflow-hidden ${theme === 'light' ? 'bg-[#f1f5f9]' : 'bg-[#3b0e3d]'}`}>
      <HeroSection />
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  const location = useLocation()
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('theme') || 'dark'
  })
  const [language] = useState('en')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.classList.toggle('light', theme === 'light')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    let observer
    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible')
            }
          })
        },
        { threshold: 0.14 },
      )
      document.querySelectorAll('.fade-up').forEach(element => observer.observe(element))
    }, 50)
    return () => {
      clearTimeout(timer)
      if (observer) observer.disconnect()
    }
  }, [theme, location.pathname])

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  // Track real visitor visits (once per session per day, excluding admin)
  useEffect(() => {
    if (location.pathname === '/admin') return
    const today = new Date().toISOString().slice(0, 10)
    const trackedKey = `iite_visit_${today}`
    if (!sessionStorage.getItem(trackedKey)) {
      sessionStorage.setItem(trackedKey, '1')
      const endpoint = import.meta.env.DEV ? '/api/track-visit' : '/api/track-visit.php'
      fetch(endpoint, { method: 'POST' }).catch(() => {})
    }
  }, [location.pathname])

  return (
    <LanguageProvider language="en" toggleLanguage={() => {}}>
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-iite-dark text-white' : 'bg-white text-slate-900'} transition-colors duration-500`}>
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />
        {location.pathname !== '/admin' && <Navbar theme={theme} setTheme={setTheme} />}
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage theme={theme} />} />
          <Route path="/innovation_competition" element={<InnovationCompetitionPage theme={theme} />} />
          <Route path="/proceeding" element={<ProceedingPage theme={theme} />} />
          <Route path="/international_seminar" element={<InternationalSeminarPage theme={theme} />} />
          <Route path="/greenyouth" element={<GreenYouthPage theme={theme} />} />
          <Route path="/msme" element={<MSMEPage theme={theme} />} />
          <Route path="/news" element={<NewsPage theme={theme} />} />
          <Route path="/news/:slug" element={<NewsDetailPage theme={theme} />} />
          <Route path="/awards" element={<AwardsPage theme={theme} />} />
          <Route path="/posters" element={<PosterArchivePage theme={theme} />} />
          <Route path="/admin" element={<AdminPage theme={theme} />} />
        </Routes>
        {location.pathname !== '/admin' && <Footer theme={theme} />}
      </div>
    </LanguageProvider>
  )
}

export default App
