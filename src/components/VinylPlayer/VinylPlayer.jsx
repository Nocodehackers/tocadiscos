import VinylDisc from './VinylDisc/VinylDisc'
import TrackInfo from './TrackInfo/TrackInfo'
import './VinylPlayer.css'

function VinylPlayer({ currentTrack, isPlaying, currentTime, duration, onSeek }) {
  return (
    <div className="vinyl-player">
      <VinylDisc currentTrack={currentTrack} isPlaying={isPlaying} />
      <TrackInfo
        currentTrack={currentTrack}
        currentTime={currentTime}
        duration={duration}
        onSeek={onSeek}
      />
    </div>
  )
}

export default VinylPlayer
