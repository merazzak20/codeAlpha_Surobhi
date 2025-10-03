// src/components/PlayerComponent.jsx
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
  theme = "light", // Add theme as a prop with default value
}) => {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
      if (isPlaying) {
        audio.play().catch((e) => console.error("Playback failed:", e));
      } else {
        audio.pause();
      }
    }
  }, [isPlaying, volume, currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const handleEnded = () => nextTrack();
      audio.addEventListener("ended", handleEnded);
      return () => audio.removeEventListener("ended", handleEnded);
    }
  }, [currentTrackIndex, nextTrack]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  if (!currentTrack) {
    return (
      <div
        className={`p-6 text-center rounded-lg border ${
          theme === "dark"
            ? "bg-gray-800 border-gray-600 text-gray-400"
            : "bg-white border-gray-200"
        }`}
      >
        No track selected
      </div>
    );
  }

  return (
    <div
      className={`p-6 text-center rounded-lg border ${
        theme === "dark"
          ? "bg-gray-800 border-gray-600"
          : "bg-white border-gray-200"
      }`}
    >
      <audio ref={audioRef} src={currentTrack.url} preload="metadata" />
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-1">{currentTrack.name}</h3>
        <p className="text-gray-600 dark:text-gray-300">
          by {currentTrack.artist}
        </p>
      </div>
      <div className="flex justify-center items-center gap-6 mb-4">
        <button
          onClick={prevTrack}
          className="text-3xl cursor-pointer hover:text-blue-500 transition-colors"
        >
          ⏮
        </button>
        <button
          onClick={togglePlay}
          className="text-4xl cursor-pointer hover:text-blue-500 transition-colors"
        >
          {isPlaying ? "⏸" : "▶"}
        </button>
        <button
          onClick={nextTrack}
          className="text-3xl cursor-pointer hover:text-blue-500 transition-colors"
        >
          ⏭
        </button>
      </div>
      <div className="mb-4">
        <label className="block text-sm mb-1">Volume</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg slider dark:bg-gray-600 appearance-none cursor-pointer"
        />
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Playlist: {currentTrackIndex + 1} / {currentPlaylist.length}
      </p>
    </div>
  );
};

export default PlayerComponent;
