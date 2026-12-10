import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import BrandMark from './components/BrandMark.jsx'
import Home from './pages/Home.jsx'
import Info from './pages/Info.jsx'
import Section from './pages/Section.jsx'
import { getSpace } from './data/houseImages.js'

export default function App() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  // Floor pages (Ground Floor, First Floor) fit one screen like Home.
  const isFloor = !!getSpace(pathname.replace(/^\/|\/$/g, ''))?.rooms

  // Start every page at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className={isHome ? 'app app-home' : isFloor ? 'app app-fit' : 'app'}>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/info" element={<Info />} />
          <Route path="/:sectionId" element={<Section />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isHome && !isFloor && <footer className="footer"><BrandMark /><span>A home in the making</span></footer>}
    </div>
  )
}
