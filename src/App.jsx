import { useState, useCallback } from 'react'
import Header from './components/Header/Header'
import VinylPlayer from './components/VinylPlayer/VinylPlayer'
import Controls from './components/Controls/Controls'
import Playlist from './components/Playlist/Playlist'
import { TRACKS } from './data/tracks'
import { useAudioPlayer } from './hooks/useAudioPlayer'
import { usePlaylist } from './hooks/usePlaylist'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import './App.css'

function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)

  const {
    playlist,
    currentTrack,
    currentTrackIndex,
    isShuffled,
    repeatMode,
    goToNext,
    goToPrevious,
    selectTrack,
    toggleShuffle,
    toggleRepeat
  } = usePlaylist(TRACKS)

  const handleTimeUpdate = useCallback((time) => {
    setCurrentTime(time)
  }, [])

  const handleLoadedMetadata = useCallback((trackDuration) => {
    setDuration(trackDuration)
  }, [])

  const handleEnded = useCallback(() => {
    if (repeatMode === 'one') {
      setCurrentTime(0)
      setIsPlaying(true)
    } else {
      goToNext()
      if (currentTrackIndex < playlist.length - 1 || repeatMode === 'all') {
        setIsPlaying(true)
      } else {
        setIsPlaying(false)
      }
    }
  }, [repeatMode, goToNext, currentTrackIndex, playlist.length])

  const handleSeekCallback = useCallback((time) => {
    setCurrentTime(time)
  }, [])

  const { audioRef, seek } = useAudioPlayer({
    currentTrack,
    isPlaying,
    volume,
    isMuted,
    onTimeUpdate: handleTimeUpdate,
    onLoadedMetadata: handleLoadedMetadata,
    onEnded: handleEnded,
    onSeek: handleSeekCallback
  })

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handlePrevious = () => {
    goToPrevious()
    setIsPlaying(true)
  }

  const handleNext = () => {
    goToNext()
    setIsPlaying(true)
  }

  const handleTrackSelect = (index) => {
    selectTrack(index)
    setIsPlaying(true)
  }

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume)
    if (newVolume > 0) {
      setIsMuted(false)
    }
  }

  const handleToggleMute = () => {
    setIsMuted(!isMuted)
  }

  const handleVolumeUp = () => {
    setVolume(prev => Math.min(prev + 0.1, 1))
    setIsMuted(false)
  }

  const handleVolumeDown = () => {
    setVolume(prev => Math.max(prev - 0.1, 0))
  }

  useKeyboardShortcuts({
    onPlayPause: handlePlayPause,
    onNext: handleNext,
    onPrevious: handlePrevious,
    onVolumeUp: handleVolumeUp,
    onVolumeDown: handleVolumeDown,
    onToggleMute: handleToggleMute
  })

  return (
    <div className="app">
      <Header isPlaying={isPlaying} />

      <main className="main-content">
        <VinylPlayer
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          onSeek={seek}
        />

        <Controls
          isPlaying={isPlaying}
          isShuffled={isShuffled}
          repeatMode={repeatMode}
          volume={volume}
          isMuted={isMuted}
          onPlayPause={handlePlayPause}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onToggleShuffle={toggleShuffle}
          onToggleRepeat={toggleRepeat}
          onVolumeChange={handleVolumeChange}
          onToggleMute={handleToggleMute}
        />

        <Playlist
          tracks={playlist}
          currentTrackIndex={currentTrackIndex}
          onTrackSelect={handleTrackSelect}
        />
      </main>

      <audio ref={audioRef} preload="metadata" />
    </div>
  )
}

export default App
