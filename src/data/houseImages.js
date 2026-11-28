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

export const heroImage = {
  src: elevation,
  title: 'Front Elevation',
}

export const gallery = [
  {
    section: 'Elevation',
    images: [
      { src: elevation, title: 'Front Elevation', caption: '' },
      { src: elevation2, title: 'Front Elevation II', caption: '' },
    ],
  },
  {
    section: 'Doors',
    images: [
      { src: entranceDoor, title: 'Entrance Door', caption: 'Colour: brown' },
      { src: doubleDoor, title: 'Double Door Design', caption: '' },
    ],
  },
  {
    section: 'Kitchen',
    images: [
      { src: kitchen, title: 'Kitchen', caption: '' },
      { src: kitchenSink, title: 'Kitchen Sink System', caption: '' },
      { src: kitchenCeiling, title: 'Kitchen False Ceiling', caption: '' },
    ],
  },
]
