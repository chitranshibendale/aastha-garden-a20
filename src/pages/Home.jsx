import { useState } from 'react'
import { Link } from 'react-router-dom'
import ImageCard from '../components/ImageCard.jsx'
import { heroImage, gallery } from '../data/houseImages.js'

const slug = (text) => 'section-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-')

// The site uses #/ for pages, so scroll with JS instead of #anchor links.
const scrollTo = (section) => {
  const el = document.getElementById(slug(section))
  if (!el) return
  const navHeight = document.querySelector('.navbar')?.offsetHeight || 0
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navHeight - 12, behavior: 'smooth' })
}

export default function Home() {
  const [lightbox, setLightbox] = useState(null)
  const [heroFailed, setHeroFailed] = useState(false)

  const renderGrid = (images) => (
    <div className="gallery-grid">
      {images.map((img, idx) => (
        <ImageCard key={img.title + idx} {...img} onOpen={() => setLightbox(img)} />
      ))}
    </div>
  )

  return (
    <>
      <section className="hero">
        {!heroFailed && heroImage.src ? (
          <img src={heroImage.src} alt={heroImage.title} onError={() => setHeroFailed(true)} />
        ) : (
          <div className="placeholder hero-placeholder">
            <span className="placeholder-icon">🏠</span>
            <span>Main house picture goes here</span>
          </div>
        )}
        <div className="hero-overlay">
          <h1>Aastha Garden A20</h1>
          <p>Our home, under construction.</p>
          <Link to="/info" className="btn btn-light">
            View instructions →
          </Link>
        </div>
      </section>

      <nav className="section-nav" aria-label="Sections">
        {gallery.map((group) => (
          <button key={group.section} onClick={() => scrollTo(group.section)}>{group.section}</button>
        ))}
      </nav>

      {gallery.map((group) => (
        <section key={group.section} id={slug(group.section)} className="gallery-section">
          <h2>{group.section}</h2>
          {group.images && renderGrid(group.images)}
          {group.groups?.map((sub) => (
            <div key={sub.title} className="sub-section">
              <h3>{sub.title}</h3>
              {sub.note && <p className="sub-note">{sub.note}</p>}
              {renderGrid(sub.images)}
            </div>
          ))}
        </section>
      ))}

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" aria-label="Close">✕</button>
          <img src={lightbox.src} alt={lightbox.title} />
          <p>{lightbox.title}</p>
        </div>
      )}
    </>
  )
}
