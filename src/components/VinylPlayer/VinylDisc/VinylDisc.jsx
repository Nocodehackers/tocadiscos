import VinylRecord from './VinylRecord'
import AlbumArtwork from './AlbumArtwork'
import Tonearm from './Tonearm'
import './VinylDisc.css'

function VinylDisc({ currentTrack, isPlaying }) {
  return (
    <div className="vinyl-disc-container">
      <VinylRecord isPlaying={isPlaying} />
      <AlbumArtwork artworkUrl={currentTrack?.artworkUrl} isPlaying={isPlaying} />
      <Tonearm isPlaying={isPlaying} />
    </div>
  )
}

export default VinylDisc
