import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ImageCard from '../components/ImageCard.jsx'
import Lightbox from '../components/Lightbox.jsx'
import PromptSheet from '../components/PromptSheet.jsx'
import SpecSheet from '../components/SpecSheet.jsx'
import Measurements from '../components/Measurements.jsx'
import SpaceTile from '../components/SpaceTile.jsx'
import LinkCard from '../components/LinkCard.jsx'
import WorkPlan from '../components/WorkPlan.jsx'
import { getSpace, homeButtons, sectionImages } from '../data/houseImages.js'

const pad = (n) => String(n).padStart(2, '0')
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

export default function Section() {
  const { sectionId } = useParams()
  const [open, setOpen] = useState(null)
  const [promptFor, setPromptFor] = useState(null)
  const space = getSpace(sectionId)
  if (!space) return <Navigate to="/" replace />

  const all = sectionImages(space)
  const photos = all.filter((i) => i.src)
  const floor = getSpace(space.parent || space.floor)
  const pos = homeButtons.indexOf(space.id)

  const impBtn = space.important?.length > 0 && (
      <button
        type="button"
        className="imp-btn reveal"
        style={{ '--d': 2 }}
        onClick={() => setPromptFor({ img: { title: space.section, important: space.important }, kind: 'important' })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3.2 21.5 19.5H2.5z" />
          <path d="M12 9.5v4.5" />
          <path d="M12 16.8h.01" />
        </svg>
        Important details <b>{space.important.length}</b>
      </button>
  )

  // Floor page: one screen with a button per room (no scrolling, no "Next" card).
  if (space.rooms) {
    return (
      <div key={space.id} className="floor-page">
        <header className="floor-head">
          <div>
            <p className="eyebrow reveal">Space {pad(pos + 1)} of {pad(homeButtons.length)}</p>
            <h1 className="page-title reveal" style={{ '--d': 1 }}>{space.section}</h1>
          </div>
          {impBtn}
        </header>
        <div className={`room-tiles rooms-${space.rooms.length}`}>
          {space.rooms.map(getSpace).map((room, i) => (
            <SpaceTile
              key={room.id}
              space={room}
              index={i + 3}
              sub={room.groups && !room.parts ? `${plural(room.groups.length, 'room')} · ${plural(sectionImages(room).filter((x) => x.src).length, 'photo')}` : undefined}
            />
          ))}
        </div>
        {promptFor && <PromptSheet image={promptFor.img} kind={promptFor.kind} onClose={() => setPromptFor(null)} />}
      </div>
    )
  }

  let n = 0
  const renderGrid = (images, more) => (
    <div className="gallery-grid">
      {images.map((img, idx) => (
        <ImageCard
          key={img.title + idx}
          {...img}
          index={n++}
          onOpen={() => setOpen(photos.indexOf(img))}
          onPrompts={(kind) => setPromptFor({ img, kind })}
        />
      ))}
      {more && <LinkCard {...more} index={n++} />}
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
        <div className="title-row">
          <h1 className="page-title reveal" style={{ '--d': 1 }}>
            {space.section}
            {space.titleSub && <strong className="title-sub">{space.titleSub}</strong>}
          </h1>
          {space.links?.map((l) => (
            <Link key={l.to} to={`/${l.to}`} className="doc-link reveal" style={{ '--d': 2 }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z" /></svg>
              <span>{l.label}</span>
              <i aria-hidden="true">→</i>
            </Link>
          ))}
        </div>
        {space.note && <p className="page-note reveal" style={{ '--d': 2 }}>{space.note}</p>}
        {space.headTheme && (
          <p className="head-theme reveal" style={{ '--d': 2 }}>
            <span>Theme</span>
            {space.headTheme.map((c) => (
              <strong key={c.hex}><i style={{ background: c.hex }} aria-hidden="true" />{c.name}</strong>
            ))}
          </p>
        )}
        {impBtn}
      </header>

      {space.plan && <WorkPlan plan={space.plan} />}

      {space.floors && <Measurements data={space} />}

      {space.images && renderGrid(space.images, space.more)}

      {space.groups?.map((sub, i) => (
        <section key={sub.title} className="sub-section">
          <div className="sub-head">
            {!space.parts && <span className="sub-num">{pad(i + 1)}</span>}
            <div>
              <h2>{sub.title}</h2>
              {sub.note && <p className="sub-note">{sub.note}</p>}
            </div>
          </div>
          {renderGrid(sub.images, sub.more)}
        </section>
      ))}


      {space.specs && <SpecSheet specs={space.specs} />}

      {open !== null && (
        <Lightbox room={space.section} images={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} onPrompts={(img, kind) => setPromptFor({ img, kind })} />
      )}

      {promptFor && <PromptSheet image={promptFor.img} kind={promptFor.kind} onClose={() => setPromptFor(null)} />}
    </div>
  )
}
