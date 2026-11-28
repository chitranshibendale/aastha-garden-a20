import { useEffect, useMemo, useRef, useState } from 'react'
import InstructionForm from '../components/InstructionForm.jsx'
import InstructionItem from '../components/InstructionItem.jsx'
import { FLOORS, STATUSES, loadInstructions, saveInstructions, newId } from '../data/storage.js'

export default function Info() {
  const [items, setItems] = useState(loadInstructions)
  const [query, setQuery] = useState('')
  const [floor, setFloor] = useState('All')
  const [status, setStatus] = useState('open')
  const [showForm, setShowForm] = useState(false)
  const [toast, setToast] = useState('')
  const fileRef = useRef(null)

  useEffect(() => saveInstructions(items), [items])

  const flash = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  // ── CRUD ──────────────────────────────────────────────
  const add = (data) => {
    setItems([{ ...data, id: newId(), status: 'todo', createdAt: new Date().toISOString(), toldAt: null, doneAt: null, verifiedAt: null }, ...items])
    flash('Instruction added')
  }
  const update = (id, data) => setItems(items.map((i) => (i.id === id ? { ...i, ...data } : i)))
  const remove = (id) => setItems(items.filter((i) => i.id !== id))

  const changeStatus = (id, newStatus) => {
    const newIdx = STATUSES.findIndex((s) => s.id === newStatus)
    const now = new Date().toISOString()
    setItems(items.map((i) => {
      if (i.id !== id) return i
      const next = { ...i, status: newStatus }
      STATUSES.forEach((s, idx) => {
        if (!s.stamp) return
        if (idx <= newIdx) next[s.stamp] = i[s.stamp] || now
        else next[s.stamp] = null
      })
      return next
    }))
  }

  // ── Filtering ─────────────────────────────────────────
  const counts = useMemo(() => {
    const c = { all: items.length, open: 0 }
    STATUSES.forEach((s) => (c[s.id] = 0))
    items.forEach((i) => {
      c[i.status] = (c[i.status] || 0) + 1
      if (i.status !== 'verified') c.open++
    })
    return c
  }, [items])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((i) => {
      if (floor !== 'All' && i.floor !== floor) return false
      if (status === 'open' && i.status === 'verified') return false
      if (status !== 'open' && status !== 'all' && i.status !== status) return false
      if (q && ![i.text, i.room, i.notes, i.category].join(' ').toLowerCase().includes(q)) return false
      return true
    })
  }, [items, query, floor, status])

  const grouped = useMemo(() => {
    const order = [...FLOORS, ...new Set(visible.map((i) => i.floor))]
    const map = new Map()
    order.forEach((f) => map.set(f, []))
    visible.forEach((i) => map.get(i.floor).push(i))
    map.forEach((list) => list.sort((a, b) => (b.priority === 'high') - (a.priority === 'high')))
    return [...map.entries()].filter(([, list]) => list.length)
  }, [visible])

  // ── Tools ─────────────────────────────────────────────
  const copyForBuilder = async () => {
    const list = visible.filter((i) => i.status !== 'verified')
    if (!list.length) return flash('Nothing open in the current view')
    let text = '🏡 Aastha Garden A20 - Work points\n'
    grouped.forEach(([f, group]) => {
      const open = group.filter((i) => i.status !== 'verified')
      if (!open.length) return
      text += `\n*${f}*\n`
      open.forEach((i, n) => {
        text += `${n + 1}. ${i.room ? `[${i.room}] ` : ''}${i.text}${i.priority === 'high' ? ' ⚠️' : ''}\n`
      })
    })
    try {
      await navigator.clipboard.writeText(text)
      flash(`Copied ${list.length} point(s) - paste into WhatsApp`)
    } catch {
      prompt('Copy this text:', text)
    }
  }

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `instructions-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importBackup = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result)
        if (!Array.isArray(data)) throw new Error()
        if (confirm(`Replace your ${items.length} current instruction(s) with ${data.length} from the file?`)) {
          setItems(data)
          flash('Backup restored')
        }
      } catch {
        alert('That file is not a valid backup.')
      }
      e.target.value = ''
    }
    reader.readAsText(file)
  }

  const progress = items.length ? Math.round((counts.verified / items.length) * 100) : 0

  return (
    <div className="info-page">
      <div className="page-head">
        <div>
          <h1>Instructions for the builder</h1>
          <p className="muted">Everything I've asked for - and whether I've checked it myself.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm((s) => !s)}>
          {showForm ? 'Close' : '+ New instruction'}
        </button>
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

      {showForm && (
        <div className="card">
          <InstructionForm onSave={add} />
        </div>
      )}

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
        <button className="btn btn-ghost" onClick={copyForBuilder}>📋 Copy list for WhatsApp</button>
        <button className="btn btn-ghost" onClick={exportBackup}>⬇️ Export backup</button>
        <button className="btn btn-ghost" onClick={() => fileRef.current.click()}>⬆️ Import backup</button>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={importBackup} />
      </div>

      {grouped.length === 0 ? (
        <div className="empty">
          {items.length === 0 ? 'No instructions yet. Add your first one above.' : 'Nothing matches these filters.'}
        </div>
      ) : (
        grouped.map(([f, list]) => (
          <section key={f} className="floor-group">
            <h2>{f} <span className="count">{list.length}</span></h2>
            <ul className="instruction-list">
              {list.map((item) => (
                <InstructionItem
                  key={item.id}
                  item={item}
                  onUpdate={(data) => update(item.id, data)}
                  onDelete={() => remove(item.id)}
                  onStatus={(s) => changeStatus(item.id, s)}
                />
              ))}
            </ul>
          </section>
        ))
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
