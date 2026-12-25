import { useEffect, useRef } from 'react'
import PromptButton from './PromptButton.jsx'
import { linkedImages } from '../data/houseImages.js'

// Full-screen photo viewer: swipe or use arrows to move between photos.
export default function Lightbox({ room, images, index, onIndex, onClose, onPrompts }) {
  const touch = useRef(null)
  const scroller = useRef(null)
  const img = images[index]
  const linked = linkedImages(img)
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
          {onPrompts && !linked.length && (
            <>
              <PromptButton className="lb-prompt" count={(img.prompts || []).length} onClick={() => onPrompts(img, 'prompts')} />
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
        {linked.length ? (
          <div className="lb-pair" key={img.src}>
            {[{ img, room }, ...linked].map((v) => (
              <figure key={v.img.src}>
                <figcaption>
                  <span>
                    <small>{v.room}</small>
                    <strong>{v.img.title}</strong>
                  </span>
                  {onPrompts && (
                    <PromptButton className="lb-prompt" count={(v.img.prompts || []).length} onClick={() => onPrompts(v.img, 'prompts')} />
                  )}
                </figcaption>
                <img src={v.img.src} alt={v.img.title} />
              </figure>
            ))}
          </div>
        ) : (
          <img key={img.src} src={img.src} alt={img.title} />
        )}
      </div>

      <div className="lb-bottom">
        {many && <button className="lb-btn" onClick={() => go(-1)} aria-label="Previous photo">←</button>}
        <div className="lb-caption">
          {!linked.length && <strong>{img.title}</strong>}
          {img.caption && <span>{img.caption}</span>}
        </div>
        {many && <button className="lb-btn" onClick={() => go(1)} aria-label="Next photo">→</button>}
      </div>
      {many && <p className="lb-hint">Swipe to see more</p>}
    </div>
  )
}
