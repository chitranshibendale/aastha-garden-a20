import { useState } from 'react'

// Shows the image if it exists, otherwise a placeholder box with the title.
export default function ImageCard({ src, title, caption, onOpen }) {
  const [failed, setFailed] = useState(false)
  const hasImage = src && !failed

  return (
    <figure className="image-card" onClick={hasImage ? onOpen : undefined}>
      {hasImage ? (
        <img src={src} alt={title} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <div className="placeholder">
          <span className="placeholder-icon">🖼️</span>
          <span>Image coming soon</span>
          {src && <code>{src}</code>}
        </div>
      )}
      <figcaption>
        <strong>{title}</strong>
        {caption && <span>{caption}</span>}
      </figcaption>
    </figure>
  )
}
