import { useEffect, useRef } from 'react'
import PromptButton from './PromptButton.jsx'

// Full-screen photo viewer: swipe or use arrows to move between photos.
export default function Lightbox({ images, index, onIndex, onClose, onPrompts }) {
  const touch = useRef(null)
  const scroller = useRef(null)
  const img = images[index]
  const go = (step) => onIndex((index + step + images.length) % images.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  })

  useEffect(() => {
    scroller.current?.scrollTo(0, 0)
  }, [index])

  const onTouchStart = (e) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e) => {
    if (!touch.current || e.touches.length) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x
    const dy = t.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1)
  }

  const many = images.length > 1

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={img.title}>
      <div className="lb-top">
        <span className="lb-count">{many ? `${index + 1} / ${images.length}` : ''}</span>
        <div className="lb-actions">
          {onPrompts && (
            <>
              <PromptButton className="lb-prompt" count={(img.prompts || []).length} onClick={() => onPrompts(img, 'prompts')} />
              <PromptButton className="lb-prompt" kind="important" count={(img.important || []).length} onClick={() => onPrompts(img, 'important')} />
            </>
          )}
          <button className="lb-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
      </div>

      <div
        className="lb-stage"
        ref={scroller}
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <img key={img.src} src={img.src} alt={img.title} />
      </div>

      <div className="lb-bottom">
        {many && <button className="lb-btn" onClick={() => go(-1)} aria-label="Previous photo">←</button>}
        <div className="lb-caption">
          <strong>{img.title}</strong>
          {img.caption && <span>{img.caption}</span>}
        </div>
        {many && <button className="lb-btn" onClick={() => go(1)} aria-label="Next photo">→</button>}
      </div>
      {many && <p className="lb-hint">Swipe to see more</p>}
    </div>
  )
}
