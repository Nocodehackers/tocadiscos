import { formatTime } from '../../utils/formatTime'
import './Playlist.css'

function PlaylistItem({ track, index, isActive, onClick }) {
  return (
    <div
      className={`playlist-item ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <span className="playlist-item-number">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="playlist-item-info">
        <span className="playlist-item-title">{track.title}</span>
        <span className="playlist-item-artist">{track.artist}</span>
      </div>
      <span className="playlist-item-duration">{formatTime(track.duration)}</span>
    </div>
  )
}

export default PlaylistItem
