import { useState } from 'react'

// Colour palette, finishes and do's/don'ts for a room, shown at the end of its page.
export default function SpecSheet({ specs }) {
  const [copied, setCopied] = useState(null)
  const mix = specs.colours.filter((c) => c.share)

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
          {mix.map((c) => <span key={c.hex} style={{ background: c.hex }} />)}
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
            <span className="swatch-color" style={{ background: c.hex }}>
              {c.share && <em>{c.share}%</em>}
            </span>
            <span className="swatch-body">
              <strong>{c.name}</strong>
              <code>{copied === c.hex ? '✓ Copied' : c.hex}</code>
              <span>{c.use}</span>
            </span>
          </button>
        ))}
      </div>

      <h3 className="specs-h">Colour distribution</h3>
      <div className="mix-bar">
        {mix.map((c) => (
          <span key={c.hex} style={{ background: c.hex, flexGrow: c.share }} title={`${c.name} ${c.share}%`} />
        ))}
      </div>
      <ul className="mix-legend">
        {mix.map((c) => (
          <li key={c.hex}><i style={{ background: c.hex }} /> <b>{c.share}%</b> {c.name}</li>
        ))}
      </ul>

      <h3 className="specs-h">Lighting & finishes</h3>
      <dl className="finishes">
        {specs.finishes.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>

      <div className="specs-pair">
        <div className="specs-card look">
          <span className="specs-label">✦ Desired appearance</span>
          <p>{specs.look}</p>
        </div>
        <div className="specs-card avoid">
          <span className="specs-label">✕ Strictly avoid</span>
          <ul>{specs.avoid.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
