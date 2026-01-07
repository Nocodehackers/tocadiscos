import { useState, useEffect, useCallback } from 'react'
import { shuffleArray } from '../utils/shuffleArray'

export function usePlaylist(initialTracks) {
  const [originalPlaylist, setOriginalPlaylist] = useState(initialTracks)
  const [playlist, setPlaylist] = useState(initialTracks)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [isShuffled, setIsShuffled] = useState(false)
  const [repeatMode, setRepeatMode] = useState('none')

  useEffect(() => {
    if (isShuffled) {
      const shuffled = shuffleArray(originalPlaylist)
      setPlaylist(shuffled)
      setCurrentTrackIndex(0)
    } else {
      setPlaylist(originalPlaylist)
      setCurrentTrackIndex(0)
    }
  }, [isShuffled, originalPlaylist])

  const goToNext = useCallback(() => {
    if (repeatMode === 'one') {
      return
    }

    if (currentTrackIndex < playlist.length - 1) {
      setCurrentTrackIndex(currentTrackIndex + 1)
    } else if (repeatMode === 'all') {
      setCurrentTrackIndex(0)
    }
  }, [currentTrackIndex, playlist.length, repeatMode])

  const goToPrevious = useCallback(() => {
    if (currentTrackIndex > 0) {
      setCurrentTrackIndex(currentTrackIndex - 1)
    } else if (repeatMode === 'all') {
      setCurrentTrackIndex(playlist.length - 1)
    }
  }, [currentTrackIndex, playlist.length, repeatMode])

  const selectTrack = useCallback((index) => {
    if (index >= 0 && index < playlist.length) {
      setCurrentTrackIndex(index)
    }
  }, [playlist.length])

  const toggleShuffle = useCallback(() => {
    setIsShuffled(!isShuffled)
  }, [isShuffled])

  const toggleRepeat = useCallback(() => {
    const modes = ['none', 'all', 'one']
    const currentIndex = modes.indexOf(repeatMode)
    const nextIndex = (currentIndex + 1) % modes.length
    setRepeatMode(modes[nextIndex])
  }, [repeatMode])

  const currentTrack = playlist[currentTrackIndex]

  return {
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
  }
}
