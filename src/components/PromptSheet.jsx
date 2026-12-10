import { useEffect, useState } from 'react'

// Panel listing the AI prompts saved for one picture, each with a Copy button.
export default function PromptSheet({ image, onClose }) {
  const [copied, setCopied] = useState(null)
  const prompts = image.prompts || []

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
      <div className="sheet" role="dialog" aria-modal="true" aria-label={`AI prompts for ${image.title}`} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grip" aria-hidden="true" />
        <div className="sheet-head">
          {image.src && <img src={image.src} alt="" />}
          <div>
            <p className="eyebrow">AI prompts</p>
            <h2>{image.title}</h2>
          </div>
          <button className="sheet-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="sheet-body">
          {prompts.length === 0 ? (
            <div className="sheet-empty">
              <p>No prompt saved for this picture yet.</p>
            </div>
          ) : (
            <ol className="prompt-list">
              {prompts.map((text, i) => (
                <li key={i}>
                  <div className="prompt-meta">
                    <span>{prompts.length > 1 ? `Prompt ${i + 1}` : 'Prompt'}</span>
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
