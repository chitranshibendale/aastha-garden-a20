import { Link } from 'react-router-dom'

// A numbered card that opens another page (e.g. all the Hall switchboards).
export default function LinkCard({ to, title, hint, covers = [], index = 0 }) {
  return (
    <Link to={`/${to}`} className="image-card link-card reveal" style={{ '--d': index }}>
      <div className="image-frame">
        <div className={`link-covers covers-${covers.length}`}>
          {covers.map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
        </div>
      </div>
      <div className="link-card-foot">
        <span className="card-no">{String(index + 1).padStart(2, '0')}</span>
        <div>
          <strong>{title}</strong>
          <span className="link-hint">{hint} <i aria-hidden="true">→</i></span>
        </div>
      </div>
    </Link>
  )
}
