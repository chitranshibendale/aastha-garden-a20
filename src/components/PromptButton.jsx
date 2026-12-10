// Small ✦ button on a photo that opens its saved AI prompts.
export default function PromptButton({ count = 0, onClick, className = '' }) {
  return (
    <button
      type="button"
      className={`prompt-btn ${className}`}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      aria-label={count ? `View ${count} AI prompt${count === 1 ? '' : 's'}` : 'View AI prompts'}
      title="AI prompts"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
      </svg>
      <span>Prompt</span>
      {count > 0 && <b className="prompt-count">{count}</b>}
    </button>
  )
}
