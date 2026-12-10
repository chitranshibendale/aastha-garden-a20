import { Link } from 'react-router-dom'
import { sectionImages } from '../data/houseImages.js'

// Photo button for a space, floor or room: cover photo, name and photo count.
export default function SpaceTile({ space, index = 0, sub }) {
  const photos = sectionImages(space).filter((i) => i.src)
  const cover = space.cover || photos[0]?.src
  const count = photos.length

  return (
    <Link to={`/${space.id}`} className={`tile reveal ${cover ? '' : 'tile-empty'}`} style={{ '--d': index }}>
      {cover ? (
        <img className="tile-img" src={cover} alt="" />
      ) : (
        <svg className="tile-mark" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M6 40V18L24 6l18 12v22" />
          <path d="M18 40V28h12v12" />
        </svg>
      )}
      <span className="tile-shade" aria-hidden="true" />
      <span className="tile-top">
        <span className="tile-arrow" aria-hidden="true">↗</span>
      </span>
      <span className="tile-bottom">
        <span className="tile-label">{space.section}</span>
        <span className="tile-meta">{sub || (count ? `${count} ${count === 1 ? 'photo' : 'photos'}` : 'Photos coming soon')}</span>
      </span>
    </Link>
  )
}
