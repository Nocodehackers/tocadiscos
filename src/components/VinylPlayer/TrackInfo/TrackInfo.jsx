import ProgressBar from './ProgressBar'
import './TrackInfo.css'

function TrackInfo({ currentTrack, currentTime, duration, onSeek }) {
  if (!currentTrack) return null

  return (
    <div className="track-info">
      <h2 className="track-title">{currentTrack.title}</h2>
      <p className="track-artist">{currentTrack.artist}</p>
      <p className="track-album">
        {currentTrack.album} • {currentTrack.year}
      </p>

      <ProgressBar
        currentTime={currentTime}
        duration={duration}
        onSeek={onSeek}
      />
    </div>
  )
}

export default TrackInfo
