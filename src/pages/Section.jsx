import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ImageCard from '../components/ImageCard.jsx'
import { gallery } from '../data/houseImages.js'

export default function Section() {
  const { sectionId } = useParams()
  const [lightbox, setLightbox] = useState(null)
  const section = gallery.find((g) => g.id === sectionId)
  if (!section) return <Navigate to="/" replace />

  const renderGrid = (images) => (
    <div className="gallery-grid">
      {images.map((img, idx) => (
        <ImageCard key={img.title + idx} {...img} onOpen={() => setLightbox(img)} />
      ))}
    </div>
  )

  return (
    <>
      <Link to="/" className="back-link">← Home</Link>
      <section className="gallery-section">
        <h1 className="section-title">{section.icon} {section.section}</h1>
        {section.images && renderGrid(section.images)}
        {section.groups?.map((sub) => (
          <div key={sub.title} className="sub-section">
            <h3>{sub.title}</h3>
            {sub.note && <p className="sub-note">{sub.note}</p>}
            {renderGrid(sub.images)}
          </div>
        ))}
      </section>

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
