import { useEffect, useState } from 'react'

// Panel listing the AI prompts saved for one picture, each with a Copy button.
const KINDS = {
  prompts: { eyebrow: 'AI prompts', item: 'Prompt', empty: 'No prompt saved for this picture yet.' },
  important: { eyebrow: 'Important details', item: 'Important', empty: 'No important details for this picture yet.' },
}

export default function PromptSheet({ image, kind = 'prompts', onClose }) {
  const k = KINDS[kind]
  const [copied, setCopied] = useState(null)
  const prompts = image[kind] || []

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const copy = async (text, i) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(i)
    setTimeout(() => setCopied(null), 1600)
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className={`sheet sheet--${kind}`} role="dialog" aria-modal="true" aria-label={`${k.eyebrow} for ${image.title}`} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grip" aria-hidden="true" />
        <div className="sheet-head">
          {image.src && <img src={image.src} alt="" />}
          <div>
            <p className="eyebrow">{k.eyebrow}</p>
            <h2>{image.title}</h2>
          </div>
          <button className="sheet-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="sheet-body">
          {prompts.length === 0 ? (
            <div className="sheet-empty">
              <p>{k.empty}</p>
            </div>
          ) : (
            <ol className="prompt-list">
              {prompts.map((text, i) => (
                <li key={i}>
                  <div className="prompt-meta">
                    <span>{prompts.length > 1 ? `${k.item} ${i + 1}` : k.item}</span>
                    <button onClick={() => copy(text, i)} className={copied === i ? 'is-copied' : ''}>
                      {copied === i ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  )
}
