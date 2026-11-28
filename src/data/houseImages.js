// ─────────────────────────────────────────────────────────────
// HOUSE PICTURES
// 1. Copy your photos into the  public/images/  folder.
// 2. Set `src` below to 'images/<file name>'.
// Any image that is missing shows a placeholder automatically.
// ─────────────────────────────────────────────────────────────

export const heroImage = {
  src: 'images/front-elevation.jpg',
  title: 'Front Elevation',
}

export const gallery = [
  {
    section: 'Exterior',
    images: [
      { src: 'images/front-elevation.jpg', title: 'Front Elevation', caption: 'Main view from the road' },
      { src: 'images/side-view.jpg', title: 'Side View', caption: '' },
      { src: 'images/garden.jpg', title: 'Garden / Parking', caption: '' },
    ],
  },
  {
    section: 'Ground Floor',
    images: [
      { src: 'images/gf-living-room.jpg', title: 'Living Room', caption: '' },
      { src: 'images/gf-kitchen.jpg', title: 'Kitchen', caption: '' },
      { src: 'images/gf-plan.jpg', title: 'Ground Floor Plan', caption: '' },
    ],
  },
  {
    section: 'First Floor',
    images: [
      { src: 'images/ff-east-bedroom.jpg', title: 'East-facing Bedroom', caption: '' },
      { src: 'images/ff-master-bedroom.jpg', title: 'Master Bedroom', caption: '' },
      { src: 'images/ff-plan.jpg', title: 'First Floor Plan', caption: '' },
    ],
  },
]
