import { useState } from 'react'
import { Link } from 'react-router-dom'
import { heroImage, gallery, homeButtons } from '../data/houseImages.js'

// One-screen page: house picture, title and a button for each section.
export default function Home() {
  const [heroFailed, setHeroFailed] = useState(false)
  const buttons = homeButtons.map((id) => gallery.find((g) => g.id === id)).filter(Boolean)

  return (
    <div className="home">
      <div className="home-hero">
        {!heroFailed && heroImage.src ? (
          <img src={heroImage.src} alt={heroImage.title} onError={() => setHeroFailed(true)} />
        ) : (
          <div className="placeholder hero-placeholder">
            <span className="placeholder-icon">🏠</span>
          </div>
        )}
      </div>

      <div className="home-title">
        <h1>Aastha Garden A20</h1>
        <p>Our home, under construction.</p>
      </div>

      <nav className="home-buttons" aria-label="Sections">
        {buttons.map((s) => (
          <Link key={s.id} to={`/${s.id}`} className="home-button">
            <span className="home-button-icon">{s.icon}</span>
            <span>{s.section}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
