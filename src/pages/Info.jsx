// Points come from src/data/instructions.json (a list of strings).
import { Link } from 'react-router-dom'
import instructions from '../data/instructions.json'

export default function Info() {
  return (
    <>
      <header className="page-hero">
        <Link to="/" className="back-link">← All spaces</Link>
        <p className="eyebrow reveal">For the site team</p>
        <h1 className="page-title reveal" style={{ '--d': 1 }}>Instructions</h1>
        <p className="page-meta reveal" style={{ '--d': 2 }}>
          {instructions.length === 0 ? 'Nothing pending right now' : `${instructions.length} point${instructions.length === 1 ? '' : 's'}`}
        </p>
      </header>

      {instructions.length === 0 ? (
        <div className="empty reveal" style={{ '--d': 3 }}>
          <span className="empty-mark">✓</span>
          <p>No instructions yet.</p>
        </div>
      ) : (
        <ol className="points">
          {instructions.map((point, idx) => (
            <li key={idx} className="reveal" style={{ '--d': idx + 3 }}>
              <span className="point-num">{String(idx + 1).padStart(2, '0')}</span>
              <p>{point}</p>
            </li>
          ))}
        </ol>
      )}
    </>
  )
}
