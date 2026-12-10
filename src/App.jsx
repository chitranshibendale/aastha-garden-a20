import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import BrandMark from './components/BrandMark.jsx'
import Home from './pages/Home.jsx'
import Info from './pages/Info.jsx'
import Section from './pages/Section.jsx'

export default function App() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // Start every page at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className={isHome ? 'app app-home' : 'app'}>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/info" element={<Info />} />
          <Route path="/:sectionId" element={<Section />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isHome && <footer className="footer"><BrandMark /><span>A home in the making</span></footer>}
    </div>
  )
}
