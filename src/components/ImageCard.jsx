import { useState } from 'react'
import PromptButton from './PromptButton.jsx'

// Shows the image if it exists, otherwise an elegant "awaited" placeholder.
export default function ImageCard({ src, title, caption, prompts = [], important = [], onOpen, onPrompts, index = 0 }) {
  const [failed, setFailed] = useState(false)
  const hasImage = src && !failed

  return (
    <figure
      className={`image-card reveal ${hasImage ? 'has-image' : ''}`}
      style={{ '--d': index }}
      onClick={hasImage ? onOpen : undefined}
    >
      <div className="image-frame">
        {hasImage ? (
          <>
            <img src={src} alt={title} loading="lazy" onError={() => setFailed(true)} />
            <span className="zoom-hint" aria-hidden="true">⤢</span>
            {onPrompts && (
              <div className="photo-actions">
                <PromptButton count={prompts.length} onClick={() => onPrompts('prompts')} />
                <PromptButton kind="important" count={important.length} onClick={() => onPrompts('important')} />
              </div>
            )}
          </>
        ) : (
          <div className="placeholder">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M6 40V18L24 6l18 12v22" />
              <path d="M18 40V28h12v12" />
            </svg>
            <span>Photograph awaited</span>
          </div>
        )}
      </div>
      <figcaption>
        <strong>{title}</strong>
        {caption && <span>{caption}</span>}
      </figcaption>
    </figure>
  )
}
