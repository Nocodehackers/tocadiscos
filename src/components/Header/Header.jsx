import './Header.css'

function Header({ isPlaying }) {
  return (
    <header className="header">
      <div className="logo">
        <h1 className="logo-text">VINYL</h1>
        <h2 className="logo-subtext">PLAYER</h2>
      </div>

      {isPlaying && (
        <div className="status-indicator">
          <span className="status-dot"></span>
          PLAYING
        </div>
      )}
    </header>
  )
}

export default Header
