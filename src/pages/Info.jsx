// Points come from src/data/instructions.json (a list of strings).
import instructions from '../data/instructions.json'

export default function Info() {
  return (
    <div className="info-page">
      <h1>Instructions for the builder</h1>
      <div className="card">
        {instructions.length === 0 ? (
          <p className="empty-text">No instructions yet.</p>
        ) : (
          <ol className="points">
            {instructions.map((point, idx) => <li key={idx}>{point}</li>)}
          </ol>
        )}
      </div>
    </div>
  )
}
