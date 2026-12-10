import { useState } from 'react'
import { Link } from 'react-router-dom'
import { heroImage, gallery, homeButtons, sectionImages } from '../data/houseImages.js'

// One-screen page: house picture, title and a photo tile for each space.
export default function Home() {
  const [heroFailed, setHeroFailed] = useState(false)
  const tiles = homeButtons
    .map((id) => gallery.find((g) => g.id === id))
    .filter(Boolean)
    .map((s) => {
      const photos = sectionImages(s).filter((i) => i.src)
      return { ...s, cover: s.cover || photos[0]?.src, count: photos.length }
    })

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
            <Link key={s.id} to={`/${s.id}`} className="tile reveal" style={{ '--d': i + 3 }}>
              {s.cover && <img className="tile-img" src={s.cover} alt="" />}
              <span className="tile-shade" aria-hidden="true" />
              <span className="tile-top">
                <span className="tile-arrow" aria-hidden="true">↗</span>
              </span>
              <span className="tile-bottom">
                <span className="tile-label">{s.section}</span>
                <span className="tile-meta">{s.count} {s.count === 1 ? 'photo' : 'photos'}</span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
