import { useEffect, useRef } from 'react'

export function useAudioPlayer({
  currentTrack,
  isPlaying,
  volume,
  isMuted,
  onTimeUpdate,
  onLoadedMetadata,
  onEnded,
  onSeek
}) {
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      const playPromise = audio.play()
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log('Playback prevented:', error)
        })
      }
    } else {
      audio.pause()
    }
  }, [isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (currentTrack) {
      audio.src = currentTrack.audioUrl
      audio.load()

      if (isPlaying) {
        const playPromise = audio.play()
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log('Playback prevented:', error)
          })
        }
      }
    }
  }, [currentTrack, isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = isMuted ? 0 : volume
  }, [volume, isMuted])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => {
      onTimeUpdate(audio.currentTime)
    }

    const handleLoadedMetadata = () => {
      onLoadedMetadata(audio.duration)
    }

    const handleEnded = () => {
      onEnded()
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [onTimeUpdate, onLoadedMetadata, onEnded])

  const seek = (time) => {
    const audio = audioRef.current
    if (audio) {
      audio.currentTime = time
      onSeek(time)
    }
  }

  return { audioRef, seek }
}
