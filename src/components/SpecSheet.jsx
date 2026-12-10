import { useState } from 'react'

// Colour theme and palette for a room, shown at the end of its page.
export default function SpecSheet({ specs }) {
  const [copied, setCopied] = useState(null)

  const copy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(hex)
      setTimeout(() => setCopied(null), 1400)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section className="specs">
      <p className="eyebrow">Specifications</p>
      <h2 className="specs-title">{specs.title}</h2>

      <div className="specs-theme">
        <div className="theme-chips" aria-hidden="true">
          {specs.colours.slice(0, 4).map((c) => <span key={c.hex} style={{ background: c.hex }} />)}
        </div>
        <div>
          <span className="specs-label">Colour theme</span>
          <strong>{specs.theme}</strong>
        </div>
      </div>

      <h3 className="specs-h">Palette</h3>
      <div className="swatches">
        {specs.colours.map((c) => (
          <button key={c.hex} className="swatch" onClick={() => copy(c.hex)} title="Copy HEX code">
            <span className="swatch-color" style={{ background: c.hex }} />
            <span className="swatch-body">
              <strong>{c.name}</strong>
              <code>{copied === c.hex ? '✓ Copied' : c.hex}</code>
              <span>{c.use}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
