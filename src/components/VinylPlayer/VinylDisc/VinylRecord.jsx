import './VinylDisc.css'

function VinylRecord({ isPlaying }) {
  return (
    <div className={`vinyl-record ${isPlaying ? 'playing' : ''}`}>
      <div className="vinyl-grooves"></div>
      <div className="vinyl-label"></div>
    </div>
  )
}

export default VinylRecord
