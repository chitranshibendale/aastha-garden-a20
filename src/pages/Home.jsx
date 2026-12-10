import { useState } from 'react'
import SpaceTile from '../components/SpaceTile.jsx'
import { heroImage, homeButtons, getSpace } from '../data/houseImages.js'

// One-screen page: house picture, title and a photo tile for each space.
export default function Home() {
  const [heroFailed, setHeroFailed] = useState(false)
  const tiles = homeButtons.map(getSpace).filter(Boolean)

  return (
    <div className="home">
      <div className="home-bg" aria-hidden="true">
        {!heroFailed && heroImage.src && (
          <img src={heroImage.src} alt="" onError={() => setHeroFailed(true)} />
        )}
      </div>
      <div className="home-shade" aria-hidden="true" />

      <div className="home-content">
        <p className="eyebrow reveal" style={{ '--d': 0 }}>Residence under construction</p>
        <h1 className="home-title reveal" style={{ '--d': 1 }}>
          Aastha Garden <span className="home-plate">A20</span>
        </h1>
        <ul className="home-specs reveal" style={{ '--d': 2 }}>
          <li>3 BHK Duplex</li>
          <li>G + 1</li>
          <li>21′ × 50′ plot</li>
        </ul>

        <nav className="home-tiles" aria-label="Spaces">
          {tiles.map((s, i) => (
            <SpaceTile key={s.id} space={s} index={i + 3} />
          ))}
        </nav>
      </div>
    </div>
  )
}
