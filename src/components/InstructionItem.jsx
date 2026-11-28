import { useState } from 'react'
import InstructionForm from './InstructionForm.jsx'
import { STATUSES } from '../data/storage.js'

const fmt = (iso) => (iso ? new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : null)

export default function InstructionItem({ item, onUpdate, onDelete, onStatus }) {
  const [editing, setEditing] = useState(false)

  if (editing) {
    return (
      <li className="instruction editing">
        <InstructionForm
          initial={item}
          onSave={(data) => { onUpdate(data); setEditing(false) }}
          onCancel={() => setEditing(false)}
        />
      </li>
    )
  }

  const currentIdx = STATUSES.findIndex((s) => s.id === item.status)

  return (
    <li className={`instruction status-${item.status} ${item.priority === 'high' ? 'high' : ''}`}>
      <div className="instruction-head">
        <div className="tags">
          <span className="tag">{item.floor}</span>
          {item.room && <span className="tag">{item.room}</span>}
          <span className="tag tag-muted">{item.category}</span>
          {item.priority === 'high' && <span className="tag tag-high">Important</span>}
        </div>
        <div className="item-actions">
          <button className="icon-btn" title="Edit" onClick={() => setEditing(true)}>✏️</button>
          <button
            className="icon-btn"
            title="Delete"
            onClick={() => confirm('Delete this instruction?') && onDelete()}
          >🗑️</button>
        </div>
      </div>

      <p className="instruction-text">{item.text}</p>
      {item.notes && <p className="instruction-notes">📝 {item.notes}</p>}

      <div className="status-steps">
        {STATUSES.map((s, idx) => (
          <button
            key={s.id}
            className={`step ${idx <= currentIdx ? 'reached' : ''} ${idx === currentIdx ? 'current' : ''}`}
            onClick={() => onStatus(s.id)}
            title={`Mark as "${s.label}"`}
          >
            <span className="dot">{idx < currentIdx || s.id === 'verified' && idx === currentIdx ? '✓' : idx + 1}</span>
            <span className="step-label">{s.label}</span>
            {s.stamp && item[s.stamp] && idx <= currentIdx && <span className="step-date">{fmt(item[s.stamp])}</span>}
          </button>
        ))}
      </div>
    </li>
  )
}
