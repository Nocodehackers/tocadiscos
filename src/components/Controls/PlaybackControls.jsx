import './Controls.css'

function PlaybackControls({ isPlaying, onPlayPause, onPrevious, onNext }) {
  return (
    <div className="playback-controls">
      <button
        className="control-button"
        onClick={onPrevious}
        aria-label="Previous track"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 20L9 12L19 4V20Z" fill="currentColor" />
          <path d="M5 19V5" strokeLinecap="round" />
        </svg>
      </button>

      <button
        className={`control-button play-button ${isPlaying ? 'active' : ''}`}
        onClick={onPlayPause}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      <button
        className="control-button"
        onClick={onNext}
        aria-label="Next track"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 4L15 12L5 20V4Z" fill="currentColor" />
          <path d="M19 5V19" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

export default PlaybackControls
