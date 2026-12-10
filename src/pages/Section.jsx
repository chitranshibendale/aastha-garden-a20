import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ImageCard from '../components/ImageCard.jsx'
import { gallery, homeButtons } from '../data/houseImages.js'

const pad = (n) => String(n).padStart(2, '0')

export default function Section() {
  const { sectionId } = useParams()
  const [lightbox, setLightbox] = useState(null)
  const section = gallery.find((g) => g.id === sectionId)
  if (!section) return <Navigate to="/" replace />

  const all = [...(section.images || []), ...(section.groups || []).flatMap((g) => g.images)]
  const ready = all.filter((i) => i.src).length
  const awaited = all.length - ready

  // Chapter number and "next" link follow the order of the Home buttons.
  const pos = homeButtons.indexOf(section.id)
  const nextId = pos >= 0 ? homeButtons[(pos + 1) % homeButtons.length] : null
  const next = nextId && gallery.find((g) => g.id === nextId)

  let n = 0
  const renderGrid = (images) => (
    <div className="gallery-grid">
      {images.map((img, idx) => (
        <ImageCard key={img.title + idx} {...img} index={n++} onOpen={() => setLightbox(img)} />
      ))}
    </div>
  )

  return (
    <>
      <header className="page-hero">
        <Link to="/" className="back-link">← All spaces</Link>
        {pos >= 0 && (
          <p className="eyebrow reveal">Chapter {pad(pos + 1)} / {pad(homeButtons.length)}</p>
        )}
        <h1 className="page-title reveal" style={{ '--d': 1 }}>{section.section}</h1>
        <p className="page-meta reveal" style={{ '--d': 2 }}>
          {ready} {ready === 1 ? 'view' : 'views'}
          {awaited > 0 && <> · {awaited} awaited</>}
        </p>
      </header>

      {section.images && renderGrid(section.images)}

      {section.groups?.map((sub, i) => (
        <section key={sub.title} className="sub-section">
          <div className="sub-head">
            <span className="sub-num">{String.fromCharCode(97 + i)}.</span>
            <div>
              <h2>{sub.title}</h2>
              {sub.note && <p className="sub-note">{sub.note}</p>}
            </div>
          </div>
          {renderGrid(sub.images)}
        </section>
      ))}

      {next && (
        <Link to={`/${next.id}`} className="next-link">
          <span className="eyebrow">Next</span>
          <span className="next-title">{next.section} <span aria-hidden="true">→</span></span>
        </Link>
      )}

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
