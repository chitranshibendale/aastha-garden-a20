// Small round icon on a photo: the eye opens its saved prompt/info,
// the "!" opens its important details.
const ICONS = {
  prompts: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  important: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.2 21.5 19.5H2.5z" />
      <path d="M12 9.5v4.5" />
      <circle cx="12" cy="16.8" r="0.4" />
    </svg>
  ),
}
const LABELS = { prompts: 'View info', important: 'View important details' }

export default function PromptButton({ kind = 'prompts', count = 0, onClick, className = '' }) {
  return (
    <button
      type="button"
      className={`prompt-btn prompt-btn--${kind} ${count ? 'has-items' : ''} ${className}`}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      aria-label={LABELS[kind]}
      title={LABELS[kind]}
    >
      {ICONS[kind]}
      {count > 0 && <span className="prompt-dot" aria-hidden="true" />}
    </button>
  )
}
