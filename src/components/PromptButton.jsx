// Small round eye icon on a photo that opens its saved prompt/info.
export default function PromptButton({ count = 0, onClick, className = '' }) {
  return (
    <button
      type="button"
      className={`prompt-btn ${className}`}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      aria-label="View info"
      title="View info"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      {count > 0 && <span className="prompt-dot" aria-hidden="true" />}
    </button>
  )
}
