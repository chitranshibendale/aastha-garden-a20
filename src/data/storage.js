// Instructions are read-only on the website.
// To add or change one, edit  src/data/instructions.json  and push to GitHub.
import instructions from './instructions.json'

export const FLOORS = ['General', 'Exterior', 'Ground Floor', 'First Floor', 'Second Floor', 'Terrace']

// The workflow: tell the builder → builder does it → owner checks it.
export const STATUSES = [
  { id: 'todo', label: 'To tell', stamp: null },
  { id: 'told', label: 'Told builder', stamp: 'toldAt' },
  { id: 'done', label: 'Builder says done', stamp: 'doneAt' },
  { id: 'verified', label: 'Verified by owner', stamp: 'verifiedAt' },
]

export function loadInstructions() {
  return Array.isArray(instructions) ? instructions : []
}
