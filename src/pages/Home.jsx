import { useState } from 'react'
import { Link } from 'react-router-dom'
import ImageCard from '../components/ImageCard.jsx'
import { heroImage, gallery } from '../data/houseImages.js'
import { loadInstructions, STATUSES } from '../data/storage.js'

export default function Home() {
  const [lightbox, setLightbox] = useState(null)
  const [heroFailed, setHeroFailed] = useState(false)
  const items = loadInstructions()
  const open = items.filter((i) => i.status !== 'verified').length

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
            {open > 0 ? `${open} instruction${open === 1 ? '' : 's'} still open →` : 'Open instructions →'}
          </Link>
        </div>
      </section>

      {gallery.map((group) => (
        <section key={group.section} className="gallery-section">
          <h2>{group.section}</h2>
          <div className="gallery-grid">
            {group.images.map((img, idx) => (
              <ImageCard key={img.src + idx} {...img} onOpen={() => setLightbox(img)} />
            ))}
          </div>
        </section>
      ))}

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={lightbox.src} alt={lightbox.title} />
          <p>{lightbox.title}</p>
        </div>
      )}
    </>
  )
}
