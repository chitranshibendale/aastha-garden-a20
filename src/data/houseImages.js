// ─────────────────────────────────────────────────────────────
// HOUSE PICTURES
// 1. Copy your photos into the  src/assets/  folder.
// 2. Import them below and add them to a section.
// Any entry with src: null shows a placeholder.
// ─────────────────────────────────────────────────────────────

import elevation from '../assets/A20_Elevation.jpg'
import elevation2 from '../assets/A20_Elevation_II.png'
import doubleDoor from '../assets/Double Door Design.png'
import entranceDoor from '../assets/Enterance door - colour - brown.png'
import kitchen from '../assets/Kitchen.png'
import kitchenSink from '../assets/Kitchen Sink System.png'
import kitchenCeiling from '../assets/Kitchen false ceiling.png'
import groundFloorPlan from '../assets/Ground Floor Plan.png'
import firstFloorPlan from '../assets/First Floor Plan.webp'
import ffBigDressing from '../assets/FF Big Bedroom - Dressing Room.jpg'
import ffBigDressingLayout from '../assets/FF Big Bedroom - Dressing Room Layout.jpg'

export const heroImage = {
  src: elevation,
  title: 'Front Elevation',
}

// Every entry below gets its own page at  /<id>  (e.g. /kitchen).
// A page has either `images` directly, or `groups` (sub-sections) that each have `images`.
// Rooms have a `floor` (the floor page they belong to).
// To add a photo to a placeholder, import it above and replace `src: null` with its name.
// `prompts`: the AI prompts used to generate that picture, e.g.
//   prompts: ['First prompt…', 'Refined prompt…']
// Tap the ✦ icon on a photo to see them.
export const gallery = [
  {
    id: 'elevation',
    section: 'Elevation',
    cover: elevation2, // picture on the Home tile (otherwise the first photo is used)
    images: [
      { src: elevation, title: 'Front Elevation', caption: '', prompts: [] },
      { src: elevation2, title: 'Front Elevation II', caption: '', prompts: [] },
    ],
  },
  {
    id: 'floor-plans',
    section: 'Floor Plans',
    images: [
      { src: groundFloorPlan, title: 'Ground Floor Plan', caption: 'Tap to zoom', prompts: [] },
      { src: firstFloorPlan, title: 'First Floor Plan', caption: 'Tap to zoom', prompts: [] },
    ],
  },

  // ── Ground floor rooms ──
  {
    id: 'hall',
    floor: 'ground-floor',
    section: 'Hall',
    note: 'Drawing room · 20\'0" × 22\'8"',
    images: [
      { src: null, title: 'Hall', caption: '', prompts: [] },
    ],
  },
  {
    id: 'kitchen',
    floor: 'ground-floor',
    section: 'Kitchen',
    note: '10\'0" × 12\'6"',
    images: [
      { src: kitchen, title: 'Kitchen', caption: '', prompts: [] },
      { src: kitchenSink, title: 'Kitchen Sink System', caption: '', prompts: [] },
      { src: kitchenCeiling, title: 'Kitchen False Ceiling', caption: '', prompts: [] },
    ],
  },
  {
    id: 'ground-floor-bedroom',
    floor: 'ground-floor',
    section: 'Bedroom',
    note: '12\'0" × 14\'8"',
    images: [
      { src: null, title: 'Bedroom', caption: '', prompts: [] },
    ],
  },
  {
    id: 'ground-floor-dressing-room',
    floor: 'ground-floor',
    section: 'Dressing Room',
    note: 'Attached to the bedroom · 8\'0" × 4\'4" · Dressing table 4\'0" × 1\'6" with 4\'0" mirror · Wardrobe 2\'0" deep',
    images: [
      { src: null, title: 'Dressing Room', caption: '', prompts: [] },
    ],
  },
  {
    id: 'ground-floor-bathroom',
    floor: 'ground-floor',
    section: 'Attached Bathroom',
    note: 'Attached to the bedroom · 8\'0" × 5\'0" · Shower 3\'0" × 5\'0"',
    images: [
      { src: null, title: 'Attached Bathroom', caption: '', prompts: [] },
    ],
  },
  {
    id: 'common-bathroom',
    floor: 'ground-floor',
    section: 'Common Bathroom',
    note: 'Toilet + bath 8\'0" × 4\'8" · Basin area 5\'0" × 3\'0"',
    images: [
      { src: null, title: 'Common Toilet / Bathroom', caption: '', prompts: [] },
      { src: null, title: 'Basin Area', caption: '', prompts: [] },
    ],
  },

  // ── First floor rooms ──
  {
    id: 'first-floor-bedrooms',
    floor: 'first-floor',
    section: 'Bedrooms',
    note: 'Two bedrooms, each with attached dressing room and washroom',
    groups: [
      {
        title: 'Bedroom',
        note: '12\'0" × 14\'8" back bedroom · Dressing 8\'0" × 8\'4" · Washroom 8\'0" × 5\'0"',
        images: [
          { src: null, title: 'Bedroom', caption: '', prompts: [] },
          { src: null, title: 'Attached Dressing Room', caption: '', prompts: [] },
          { src: null, title: 'Attached Washroom', caption: '', prompts: [] },
        ],
      },
      {
        title: 'Big Bedroom (with Balcony)',
        note: '21\'0" × 12\'2" front bedroom · Dressing 8\'0" × 11\'0" · Washroom 8\'0" × 7\'4"',
        images: [
          { src: null, title: 'Bedroom', caption: '', prompts: [] },
          { src: null, title: 'Attached Balcony', caption: '', prompts: [] },
          { src: ffBigDressing, title: 'Attached Dressing Room', caption: 'Design reference', prompts: [] },
          { src: ffBigDressingLayout, title: 'Dressing Room Layout', caption: 'Wardrobe 3 ft deep · 3 ft walking space · Basin 4 ft · Dressing table 7 ft · Washroom door 3 ft', prompts: [] },
          { src: null, title: 'Attached Washroom', caption: '', prompts: [] },
        ],
      },
    ],
  },

  // ── Pages without a button (still open at their link) ──
  {
    id: 'doors',
    section: 'Doors',
    images: [
      { src: entranceDoor, title: 'Entrance Door', caption: 'Colour: brown', prompts: [] },
      { src: doubleDoor, title: 'Double Door Design', caption: '', prompts: [] },
    ],
  },
]

// Floor pages: show a button for each room on that floor, in this order.
export const floors = [
  {
    id: 'ground-floor',
    section: 'Ground Floor',
    rooms: ['hall', 'kitchen', 'ground-floor-bedroom', 'ground-floor-dressing-room', 'ground-floor-bathroom', 'common-bathroom'],
  },
  {
    id: 'first-floor',
    section: 'First Floor',
    rooms: ['first-floor-bedrooms'],
  },
]

// Buttons shown on the Home page, in this order.
export const homeButtons = ['elevation', 'floor-plans', 'ground-floor', 'first-floor']

// Find any page (space, room or floor) by its id.
export const getSpace = (id) => gallery.find((g) => g.id === id) || floors.find((f) => f.id === id)

// All pictures of a page in order (sub-sections and a floor's rooms flattened).
export const sectionImages = (section) =>
  section.rooms
    ? section.rooms.flatMap((id) => sectionImages(getSpace(id)))
    : [...(section.images || []), ...(section.groups || []).flatMap((g) => g.images)]
