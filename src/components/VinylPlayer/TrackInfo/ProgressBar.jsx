import { formatTime } from '../../../utils/formatTime'
import './TrackInfo.css'

function ProgressBar({ currentTime, duration, onSeek }) {
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0

  const handleClick = (e) => {
    if (!onSeek || !duration) return

    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percent = clickX / rect.width
    const newTime = percent * duration

    onSeek(newTime)
  }

  return (
    <div className="progress-bar-container">
      <span className="time-current">{formatTime(currentTime)}</span>

      <div className="progress-bar" onClick={handleClick}>
        <div
          className="progress-bar-fill"
          style={{ width: `${progressPercent}%` }}
        >
          <div className="progress-bar-thumb"></div>
        </div>
      </div>

      <span className="time-total">{formatTime(duration)}</span>
    </div>
  )
}

export default ProgressBar
