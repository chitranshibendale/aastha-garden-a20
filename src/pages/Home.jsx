import { useState } from 'react'
import { Link } from 'react-router-dom'
import { heroImage, gallery, homeButtons } from '../data/houseImages.js'

// One-screen page: full-bleed house picture, title and a tile for each section.
export default function Home() {
  const [heroFailed, setHeroFailed] = useState(false)
  const tiles = homeButtons.map((id) => gallery.find((g) => g.id === id)).filter(Boolean)

  return (
    <div className="home">
      <div className="home-bg" aria-hidden="true">
        {!heroFailed && heroImage.src && (
          <img src={heroImage.src} alt="" onError={() => setHeroFailed(true)} />
        )}
      </div>
      <div className="home-shade" aria-hidden="true" />

      <div className="home-content">
        <p className="eyebrow reveal" style={{ '--d': 0 }}>Private Residence · In the making</p>
        <h1 className="home-title reveal" style={{ '--d': 1 }}>
          Aastha Garden <em>A20</em>
        </h1>
        <ul className="home-specs reveal" style={{ '--d': 2 }}>
          <li>3 BHK Duplex</li>
          <li>G + 1</li>
          <li>21′ × 50′</li>
        </ul>

        <nav className="home-tiles" aria-label="Spaces">
          {tiles.map((s, i) => (
            <Link key={s.id} to={`/${s.id}`} className="tile reveal" style={{ '--d': i + 3 }}>
              <span className="tile-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="tile-label">{s.section}</span>
              <span className="tile-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
