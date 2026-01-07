import { useEffect } from 'react'

export function useKeyboardShortcuts({
  onPlayPause,
  onNext,
  onPrevious,
  onVolumeUp,
  onVolumeDown,
  onToggleMute
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return
      }

      switch (e.key) {
        case ' ':
        case 'k':
          e.preventDefault()
          onPlayPause()
          break

        case 'ArrowRight':
          e.preventDefault()
          onNext()
          break

        case 'ArrowLeft':
          e.preventDefault()
          onPrevious()
          break

        case 'ArrowUp':
          e.preventDefault()
          onVolumeUp()
          break

        case 'ArrowDown':
          e.preventDefault()
          onVolumeDown()
          break

        case 'm':
          e.preventDefault()
          onToggleMute()
          break

        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onPlayPause, onNext, onPrevious, onVolumeUp, onVolumeDown, onToggleMute])
}
