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

// Each section gets its own page at  /<id>  (e.g. /kitchen).
// A section has either `images` directly, or `groups` (sub-sections) that each have `images`.
// To add a photo to a placeholder, import it above and replace `src: null` with its name.
export const gallery = [
  {
    id: 'elevation',
    icon: '🏠',
    section: 'Elevation',
    cover: elevation2, // picture on the Home tile (otherwise the first photo is used)
    images: [
      { src: elevation, title: 'Front Elevation', caption: '' },
      { src: elevation2, title: 'Front Elevation II', caption: '' },
    ],
  },
  {
    id: 'floor-plans',
    icon: '📐',
    section: 'Floor Plans',
    images: [
      { src: groundFloorPlan, title: 'Ground Floor Plan', caption: 'Tap to zoom' },
      { src: firstFloorPlan, title: 'First Floor Plan', caption: 'Tap to zoom' },
    ],
  },
  {
    id: 'doors',
    icon: '🚪',
    section: 'Doors',
    images: [
      { src: entranceDoor, title: 'Entrance Door', caption: 'Colour: brown' },
      { src: doubleDoor, title: 'Double Door Design', caption: '' },
    ],
  },
  {
    id: 'bedrooms',
    icon: '🛏️',
    section: 'Bedrooms',
    groups: [
      {
        title: 'Ground Floor Bedroom',
        images: [
          { src: null, title: 'Bedroom', caption: '' },
          { src: null, title: 'Attached Dressing Room', caption: '' },
          { src: null, title: 'Attached Washroom', caption: '' },
        ],
      },
      {
        title: 'First Floor Bedroom',
        note: '12\'0" × 14\'8" back bedroom · Dressing 8\'0" × 8\'4" · Washroom 8\'0" × 5\'0"',
        images: [
          { src: null, title: 'Bedroom', caption: '' },
          { src: null, title: 'Attached Dressing Room', caption: '' },
          { src: null, title: 'Attached Washroom', caption: '' },
        ],
      },
      {
        title: 'First Floor Big Bedroom (with Balcony)',
        note: '21\'0" × 12\'2" front bedroom · Dressing 8\'0" × 11\'0" · Washroom 8\'0" × 7\'4"',
        images: [
          { src: null, title: 'Bedroom', caption: '' },
          { src: null, title: 'Attached Balcony', caption: '' },
          { src: ffBigDressing, title: 'Attached Dressing Room', caption: 'Design reference' },
          { src: ffBigDressingLayout, title: 'Dressing Room Layout', caption: 'Wardrobe 3 ft deep · 3 ft walking space · Basin 4 ft · Dressing table 7 ft · Washroom door 3 ft' },
          { src: null, title: 'Attached Washroom', caption: '' },
        ],
      },
    ],
  },
  {
    id: 'kitchen',
    icon: '🍳',
    section: 'Kitchen',
    images: [
      { src: kitchen, title: 'Kitchen', caption: '' },
      { src: kitchenSink, title: 'Kitchen Sink System', caption: '' },
      { src: kitchenCeiling, title: 'Kitchen False Ceiling', caption: '' },
    ],
  },
  {
    id: 'common-bathroom',
    icon: '🚿',
    section: 'Common Bathroom',
    images: [
      { src: null, title: 'Common Toilet / Bathroom', caption: 'Ground floor' },
    ],
  },
]

// Buttons shown on the Home page, in this order (section ids from above).
export const homeButtons = ['elevation', 'floor-plans', 'bedrooms', 'kitchen']

// All pictures of a section in page order (sub-sections flattened).
export const sectionImages = (section) => [
  ...(section.images || []),
  ...(section.groups || []).flatMap((g) => g.images),
]
