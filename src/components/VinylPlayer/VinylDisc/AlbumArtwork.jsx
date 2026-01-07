import './VinylDisc.css'

function AlbumArtwork({ artworkUrl, isPlaying }) {
  return (
    <div className={`album-artwork ${isPlaying ? 'playing' : ''}`}>
      <img
        src={artworkUrl || '/images/default-cover.jpg'}
        alt="Album artwork"
        className="artwork-image"
        onError={(e) => {
          e.target.src = 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&h=500&fit=crop'
        }}
      />
    </div>
  )
}

export default AlbumArtwork
