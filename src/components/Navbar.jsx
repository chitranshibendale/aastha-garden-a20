import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import BrandMark from './BrandMark.jsx'
import { gallery, homeButtons } from '../data/houseImages.js'

const spaces = homeButtons.map((id) => gallery.find((g) => g.id === id)).filter(Boolean)

export default function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const tabsRef = useRef(null)

  // Keep the current space's tab in view on small screens.
  useEffect(() => {
    tabsRef.current?.querySelector('.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [pathname])

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Aastha Garden A20 – home">
          <BrandMark />
        </Link>
      </div>
      {!isHome && (
        <nav className="space-tabs" aria-label="Spaces" ref={tabsRef}>
          <div className="container space-tabs-inner">
            {spaces.map((s) => (
              <NavLink key={s.id} to={`/${s.id}`}>{s.section}</NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
