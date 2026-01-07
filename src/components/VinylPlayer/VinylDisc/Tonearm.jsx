import './VinylDisc.css'

function Tonearm({ isPlaying }) {
  return (
    <div className={`tonearm ${isPlaying ? 'on-record' : 'off-record'}`}>
      <div className="tonearm-base"></div>
      <div className="tonearm-arm"></div>
      <div className="tonearm-head"></div>
    </div>
  )
}

export default Tonearm
