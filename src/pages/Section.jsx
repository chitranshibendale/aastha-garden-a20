import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ImageCard from '../components/ImageCard.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { gallery, homeButtons, sectionImages } from '../data/houseImages.js'

const pad = (n) => String(n).padStart(2, '0')

export default function Section() {
  const { sectionId } = useParams()
  const [open, setOpen] = useState(null)
  const section = gallery.find((g) => g.id === sectionId)
  if (!section) return <Navigate to="/" replace />

  const all = sectionImages(section)
  const photos = all.filter((i) => i.src)
  const awaited = all.length - photos.length

  // Chapter number and "next" link follow the order of the Home tiles.
  const pos = homeButtons.indexOf(section.id)
  const nextId = pos >= 0 ? homeButtons[(pos + 1) % homeButtons.length] : null
  const next = nextId && gallery.find((g) => g.id === nextId)

  let n = 0
  const renderGrid = (images) => (
    <div className="gallery-grid">
      {images.map((img, idx) => (
        <ImageCard
          key={img.title + idx}
          {...img}
          index={n++}
          onOpen={() => setOpen(photos.indexOf(img))}
        />
      ))}
    </div>
  )

  return (
    <div key={section.id}>
      <header className="page-hero">
        {pos >= 0 && <p className="eyebrow reveal">Space {pad(pos + 1)} of {pad(homeButtons.length)}</p>}
        <h1 className="page-title reveal" style={{ '--d': 1 }}>{section.section}</h1>
        <p className="page-meta reveal" style={{ '--d': 2 }}>
          <span>{photos.length} {photos.length === 1 ? 'photo' : 'photos'}</span>
          {awaited > 0 && <span>{awaited} coming soon</span>}
          {photos.length > 0 && <span className="meta-tip">Tap a photo to view</span>}
        </p>
      </header>

      {section.images && renderGrid(section.images)}

      {section.groups?.map((sub, i) => (
        <section key={sub.title} className="sub-section">
          <div className="sub-head">
            <span className="sub-num">{pad(i + 1)}</span>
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
          <span className="eyebrow">Next space</span>
          <span className="next-title">{next.section} <span aria-hidden="true">→</span></span>
        </Link>
      )}

      {open !== null && (
        <Lightbox images={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </div>
  )
}
