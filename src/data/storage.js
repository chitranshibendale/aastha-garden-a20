import seed from './instructions.json'

const KEY = 'aastha-a20-instructions'

export const FLOORS = ['General', 'Exterior', 'Ground Floor', 'First Floor', 'Second Floor', 'Terrace']
export const CATEGORIES = ['Civil', 'Electrical', 'Plumbing', 'Carpentry', 'Tiles / Flooring', 'Paint', 'Fixtures', 'Doors / Windows', 'Other']

// The workflow: tell the builder → builder does it → you check it yourself.
export const STATUSES = [
  { id: 'todo', label: 'To tell', stamp: null },
  { id: 'told', label: 'Told builder', stamp: 'toldAt' },
  { id: 'done', label: 'Builder says done', stamp: 'doneAt' },
  { id: 'verified', label: 'Verified by me', stamp: 'verifiedAt' },
]

export function loadInstructions() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw === null) return seed // first visit: start from the file in the repo
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : seed
  } catch {
    return seed
  }
}

export function saveInstructions(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    alert('Could not save - browser storage may be full or disabled.')
  }
}

export function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}
