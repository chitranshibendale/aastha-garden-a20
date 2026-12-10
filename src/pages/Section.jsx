import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ImageCard from '../components/ImageCard.jsx'
import Lightbox from '../components/Lightbox.jsx'
import PromptSheet from '../components/PromptSheet.jsx'
import SpaceTile from '../components/SpaceTile.jsx'
import { getSpace, homeButtons, sectionImages } from '../data/houseImages.js'

const pad = (n) => String(n).padStart(2, '0')
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

// Where "Next" goes: the next room on the same floor, otherwise the next Home space.
function nextOf(space) {
  if (space.floor) {
    const floor = getSpace(space.floor)
    const i = floor.rooms.indexOf(space.id)
    if (i < floor.rooms.length - 1) return getSpace(floor.rooms[i + 1])
    space = floor
  }
  const pos = homeButtons.indexOf(space.id)
  return pos >= 0 ? getSpace(homeButtons[(pos + 1) % homeButtons.length]) : null
}

export default function Section() {
  const { sectionId } = useParams()
  const [open, setOpen] = useState(null)
  const [promptFor, setPromptFor] = useState(null)
  const space = getSpace(sectionId)
  if (!space) return <Navigate to="/" replace />

  const all = sectionImages(space)
  const photos = all.filter((i) => i.src)
  const awaited = all.length - photos.length
  const floor = space.floor && getSpace(space.floor)
  const pos = homeButtons.indexOf(space.id)
  const next = nextOf(space)

  // Floor page: one screen with a button per room (no scrolling, no "Next" card).
  if (space.rooms) {
    return (
      <div key={space.id} className="floor-page">
        <header className="floor-head">
          <p className="eyebrow reveal">Space {pad(pos + 1)} of {pad(homeButtons.length)}</p>
          <h1 className="page-title reveal" style={{ '--d': 1 }}>{space.section}</h1>
          <p className="page-meta reveal" style={{ '--d': 2 }}>
            <span>{plural(space.rooms.length, 'room')}</span>
            <span>{plural(photos.length, 'photo')}</span>
          </p>
        </header>
        <div className={`room-tiles rooms-${space.rooms.length}`}>
          {space.rooms.map(getSpace).map((room, i) => (
            <SpaceTile
              key={room.id}
              space={room}
              index={i + 3}
              sub={room.groups ? `${plural(room.groups.length, 'room')} · ${plural(sectionImages(room).filter((x) => x.src).length, 'photo')}` : undefined}
            />
          ))}
        </div>
      </div>
    )
  }

  let n = 0
  const renderGrid = (images) => (
    <div className="gallery-grid">
      {images.map((img, idx) => (
        <ImageCard
          key={img.title + idx}
          {...img}
          index={n++}
          onOpen={() => setOpen(photos.indexOf(img))}
          onPrompts={() => setPromptFor(img)}
        />
      ))}
    </div>
  )

  return (
    <div key={space.id}>
      <header className="page-hero">
        {floor ? (
          <Link to={`/${floor.id}`} className="crumb reveal">← {floor.section}</Link>
        ) : (
          pos >= 0 && <p className="eyebrow reveal">Space {pad(pos + 1)} of {pad(homeButtons.length)}</p>
        )}
        <h1 className="page-title reveal" style={{ '--d': 1 }}>{space.section}</h1>
        {space.note && <p className="page-note reveal" style={{ '--d': 2 }}>{space.note}</p>}
        <p className="page-meta reveal" style={{ '--d': 2 }}>
          <span>{plural(photos.length, 'photo')}</span>
          {awaited > 0 && <span>{awaited} coming soon</span>}
          {photos.length > 0 && <span className="meta-tip">Tap a photo to view</span>}
        </p>
      </header>

      {space.images && renderGrid(space.images)}

      {space.groups?.map((sub, i) => (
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
          <span className="eyebrow">Next</span>
          <span className="next-title">{next.section} <span aria-hidden="true">→</span></span>
        </Link>
      )}

      {open !== null && (
        <Lightbox images={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} onPrompts={setPromptFor} />
      )}

      {promptFor && <PromptSheet image={promptFor} onClose={() => setPromptFor(null)} />}
    </div>
  )
}
