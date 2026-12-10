// Logo: a roofline mark, the name, and a gold "A20" plate.
export default function BrandMark({ compact = false }) {
  return (
    <span className="brandmark">
      <svg className="brandmark-icon" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" />
        <path d="M8 24V14.5L16 9l8 5.5V24" />
        <path d="M13.5 24v-5h5v5" />
      </svg>
      {!compact && <span className="brandmark-name">Aastha Garden</span>}
      <span className="brandmark-plate">A20</span>
    </span>
  )
}
