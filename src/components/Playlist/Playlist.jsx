import PlaylistItem from './PlaylistItem'
import './Playlist.css'

function Playlist({ tracks, currentTrackIndex, onTrackSelect }) {
  const upNextTracks = tracks.slice(currentTrackIndex + 1)

  return (
    <div className="playlist">
      <h3 className="playlist-header">UP NEXT</h3>

      <div className="playlist-items">
        {upNextTracks.length > 0 ? (
          upNextTracks.map((track, idx) => (
            <PlaylistItem
              key={track.id}
              track={track}
              index={currentTrackIndex + 1 + idx}
              isActive={false}
              onClick={() => onTrackSelect(currentTrackIndex + 1 + idx)}
            />
          ))
        ) : (
          <p className="playlist-empty">No more tracks in queue</p>
        )}
      </div>
    </div>
  )
}

export default Playlist
