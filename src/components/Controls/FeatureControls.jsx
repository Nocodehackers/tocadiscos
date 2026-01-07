import './Controls.css'

function FeatureControls({ isShuffled, repeatMode, onToggleShuffle, onToggleRepeat }) {
  return (
    <div className="feature-controls">
      <button
        className={`control-button ${isShuffled ? 'active' : ''}`}
        onClick={onToggleShuffle}
        aria-label="Toggle shuffle"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 3h5v5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 20L21 3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 16v5h-5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 15l6 6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 4l5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button
        className={`control-button ${repeatMode !== 'none' ? 'active' : ''}`}
        onClick={onToggleRepeat}
        aria-label="Toggle repeat"
      >
        {repeatMode === 'one' ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 1l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 23l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="12" y="16" fontSize="10" fill="currentColor" textAnchor="middle">1</text>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 1l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 23l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
    </div>
  )
}

export default FeatureControls
