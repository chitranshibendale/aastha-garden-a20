import { STATUSES } from '../data/storage.js'

const fmt = (iso) => (iso ? new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : null)

export default function InstructionItem({ item }) {
  const currentIdx = Math.max(0, STATUSES.findIndex((s) => s.id === item.status))

  return (
    <li className={`instruction status-${STATUSES[currentIdx].id} ${item.priority === 'high' ? 'high' : ''}`}>
      <div className="tags">
        <span className="tag">{item.floor}</span>
        {item.room && <span className="tag">{item.room}</span>}
        {item.category && <span className="tag tag-muted">{item.category}</span>}
        {item.priority === 'high' && <span className="tag tag-high">Important</span>}
      </div>

      <p className="instruction-text">{item.text}</p>
      {item.notes && <p className="instruction-notes">📝 {item.notes}</p>}

      <div className="status-steps">
        {STATUSES.map((s, idx) => (
          <div key={s.id} className={`step ${idx <= currentIdx ? 'reached' : ''} ${idx === currentIdx ? 'current' : ''}`}>
            <span className="dot">{idx < currentIdx || (s.id === 'verified' && idx === currentIdx) ? '✓' : idx + 1}</span>
            <span className="step-label">{s.label}</span>
            {s.stamp && item[s.stamp] && idx <= currentIdx && <span className="step-date">{fmt(item[s.stamp])}</span>}
          </div>
        ))}
      </div>
    </li>
  )
}
