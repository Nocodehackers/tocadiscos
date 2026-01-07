import PlaybackControls from './PlaybackControls'
import FeatureControls from './FeatureControls'
import VolumeControl from './VolumeControl'
import './Controls.css'

function Controls({
  isPlaying,
  isShuffled,
  repeatMode,
  volume,
  isMuted,
  onPlayPause,
  onPrevious,
  onNext,
  onToggleShuffle,
  onToggleRepeat,
  onVolumeChange,
  onToggleMute
}) {
  return (
    <div className="controls">
      <div className="controls-left">
        <PlaybackControls
          isPlaying={isPlaying}
          onPlayPause={onPlayPause}
          onPrevious={onPrevious}
          onNext={onNext}
        />
        <FeatureControls
          isShuffled={isShuffled}
          repeatMode={repeatMode}
          onToggleShuffle={onToggleShuffle}
          onToggleRepeat={onToggleRepeat}
        />
      </div>

      <div className="controls-right">
        <VolumeControl
          volume={volume}
          isMuted={isMuted}
          onVolumeChange={onVolumeChange}
          onToggleMute={onToggleMute}
        />
      </div>
    </div>
  )
}

export default Controls
