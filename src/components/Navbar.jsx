import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import BrandMark from './BrandMark.jsx'
import { getSpace, homeButtons } from '../data/houseImages.js'

const spaces = homeButtons.map(getSpace).filter(Boolean)

export default function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  // A room highlights the floor it belongs to.
  const current = getSpace(pathname.replace(/^\/|\/$/g, ''))
  const activeId = current?.floor || current?.id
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
              <Link key={s.id} to={`/${s.id}`} className={s.id === activeId ? 'active' : undefined}>
                {s.section}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
