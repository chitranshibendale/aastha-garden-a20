import { useState } from 'react'
import { FLOORS, CATEGORIES } from '../data/storage.js'

const empty = { text: '', floor: 'General', room: '', category: 'Other', priority: 'normal', notes: '' }

export default function InstructionForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({ ...empty, ...initial })
  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!form.text.trim()) return
    onSave({ ...form, text: form.text.trim(), room: form.room.trim(), notes: form.notes.trim() })
    if (!initial) setForm(empty)
  }

  return (
    <form className="instruction-form" onSubmit={submit}>
      <label className="full">
        What needs to be done?
        <textarea
          value={form.text}
          onChange={set('text')}
          placeholder="e.g. Mirror in the east-facing bedroom should be on the north-east side"
          rows={3}
          autoFocus={!!initial}
          required
        />
      </label>
      <label>
        Floor
        <select value={form.floor} onChange={set('floor')}>
          {FLOORS.map((f) => <option key={f}>{f}</option>)}
        </select>
      </label>
      <label>
        Room / Area
        <input value={form.room} onChange={set('room')} placeholder="e.g. Kitchen, East bedroom" />
      </label>
      <label>
        Category
        <select value={form.category} onChange={set('category')}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>
        Priority
        <select value={form.priority} onChange={set('priority')}>
          <option value="normal">Normal</option>
          <option value="high">High - important</option>
        </select>
      </label>
      <label className="full">
        Notes (optional)
        <input value={form.notes} onChange={set('notes')} placeholder="Measurements, reference, who to call…" />
      </label>
      <div className="form-actions full">
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>}
        <button type="submit" className="btn btn-primary">{initial ? 'Save changes' : '+ Add instruction'}</button>
      </div>
    </form>
  )
}
