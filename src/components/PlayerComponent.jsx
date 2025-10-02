// src/components/PlayerComponent.js
import React, { useRef, useEffect } from "react";

const PlayerComponent = ({
  currentTrack,
  isPlaying,
  setIsPlaying,
  nextTrack,
  prevTrack,
  volume,
  setVolume,
  currentPlaylist,
  currentTrackIndex,
}) => {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
      if (isPlaying) {
        audio.play();
      } else {
        audio.pause();
      }
    }
  }, [isPlaying, volume, currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener("ended", nextTrack);
      return () => audio.removeEventListener("ended", nextTrack);
    }
  }, [currentTrackIndex, nextTrack]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  if (!currentTrack) {
    return <div className="player-section">No track selected</div>;
  }

  return (
    <div className="player-section">
      <audio ref={audioRef} src={currentTrack.url} preload="metadata" />
      <div className="track-info">
        <h3>{currentTrack.name}</h3>
        <p>by {currentTrack.artist}</p>
      </div>
      <div className="controls">
        <button onClick={prevTrack}>⏮</button>
        <button onClick={togglePlay}>{isPlaying ? "⏸" : "▶"}</button>
        <button onClick={nextTrack}>⏭</button>
        <div className="volume-control">
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
          />
        </div>
      </div>
      <p>
        Playlist: {currentTrackIndex + 1} / {currentPlaylist.length}
      </p>
    </div>
  );
};

export default PlayerComponent;
