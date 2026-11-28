import { useMemo, useState } from 'react'
import InstructionItem from '../components/InstructionItem.jsx'
import { FLOORS, STATUSES, loadInstructions } from '../data/storage.js'

const items = loadInstructions()

export default function Info() {
  const [query, setQuery] = useState('')
  const [floor, setFloor] = useState('All')
  const [status, setStatus] = useState('open')
  const [toast, setToast] = useState('')

  const flash = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  const counts = useMemo(() => {
    const c = { all: items.length, open: 0 }
    STATUSES.forEach((s) => (c[s.id] = 0))
    items.forEach((i) => {
      c[i.status] = (c[i.status] || 0) + 1
      if (i.status !== 'verified') c.open++
    })
    return c
  }, [])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((i) => {
      if (floor !== 'All' && i.floor !== floor) return false
      if (status === 'open' && i.status === 'verified') return false
      if (status !== 'open' && status !== 'all' && i.status !== status) return false
      if (q && ![i.text, i.room, i.notes, i.category].join(' ').toLowerCase().includes(q)) return false
      return true
    })
  }, [query, floor, status])

  const grouped = useMemo(() => {
    const order = [...new Set([...FLOORS, ...visible.map((i) => i.floor)])]
    const map = new Map(order.map((f) => [f, []]))
    visible.forEach((i) => map.get(i.floor).push(i))
    map.forEach((list) => list.sort((a, b) => (b.priority === 'high') - (a.priority === 'high')))
    return [...map.entries()].filter(([, list]) => list.length)
  }, [visible])

  const copyList = async () => {
    const open = grouped.map(([f, g]) => [f, g.filter((i) => i.status !== 'verified')]).filter(([, g]) => g.length)
    if (!open.length) return flash('Nothing open in the current view')
    let text = '🏡 Aastha Garden A20 - Work points\n'
    open.forEach(([f, g]) => {
      text += `\n*${f}*\n`
      g.forEach((i, n) => {
        text += `${n + 1}. ${i.room ? `[${i.room}] ` : ''}${i.text}${i.priority === 'high' ? ' ⚠️' : ''}\n`
      })
    })
    try {
      await navigator.clipboard.writeText(text)
      flash('List copied')
    } catch {
      prompt('Copy this text:', text)
    }
  }

  const progress = items.length ? Math.round((counts.verified / items.length) * 100) : 0

  return (
    <div className="info-page">
      <div className="page-head">
        <div>
          <h1>Instructions for the builder</h1>
          <p className="muted">Every point for the house, and where each one stands.</p>
        </div>
      </div>

      <div className="stats">
        {STATUSES.map((s) => (
          <button key={s.id} className={`stat stat-${s.id} ${status === s.id ? 'active' : ''}`} onClick={() => setStatus(s.id)}>
            <span className="stat-num">{counts[s.id]}</span>
            <span className="stat-label">{s.label}</span>
          </button>
        ))}
      </div>
      <div className="progress" title={`${progress}% verified`}>
        <div className="progress-bar" style={{ width: `${progress}%` }} />
        <span>{progress}% verified</span>
      </div>

      <div className="toolbar">
        <input className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="🔍 Search…" />
        <select value={floor} onChange={(e) => setFloor(e.target.value)}>
          <option value="All">All floors</option>
          {FLOORS.map((f) => <option key={f}>{f}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="open">Open (not verified) · {counts.open}</option>
          <option value="all">Everything · {counts.all}</option>
          {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label} · {counts[s.id]}</option>)}
        </select>
      </div>

      <div className="toolbar toolbar-actions">
        <button className="btn btn-ghost" onClick={copyList}>📋 Copy list</button>
      </div>

      {grouped.length === 0 ? (
        <div className="empty">{items.length === 0 ? 'No instructions yet.' : 'Nothing matches these filters.'}</div>
      ) : (
        grouped.map(([f, list]) => (
          <section key={f} className="floor-group">
            <h2>{f} <span className="count">{list.length}</span></h2>
            <ul className="instruction-list">
              {list.map((item) => <InstructionItem key={item.id} item={item} />)}
            </ul>
          </section>
        ))
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
