// src/App.jsx
import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import UploadComponent from "./components/UploadComponent";
import SearchComponent from "./components/SearchComponent";
import PlaylistComponent from "./components/PlaylistComponent";
import PlayerComponent from "./components/PlayerComponent";

function App() {
  const [tracks, setTracks] = useState([]); // All uploaded tracks: {id, name, artist, genre, file, url}
  const [currentPlaylist, setCurrentPlaylist] = useState([]); // Current playlist: array of track ids
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [searchTerm, setSearchTerm] = useState("");
  const [theme, setTheme] = useState("light"); // 'light' or 'dark'

  const filteredTracks = tracks.filter(
    (track) =>
      track.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      track.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      track.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentTrack =
    currentPlaylist.length > 0
      ? tracks.find((t) => t.id === currentPlaylist[currentTrackIndex])
      : null;

  useEffect(() => {
    // Load tracks from localStorage on mount
    const savedTracks = localStorage.getItem("tracks");
    if (savedTracks) {
      setTracks(JSON.parse(savedTracks).map((t) => ({ ...t, url: t.url }))); // URLs might need recreation
    }
  }, []);

  useEffect(() => {
    // Save tracks to localStorage
    localStorage.setItem("tracks", JSON.stringify(tracks));
  }, [tracks]);

  const addToPlaylist = (trackId) => {
    if (!currentPlaylist.includes(trackId)) {
      setCurrentPlaylist([...currentPlaylist, trackId]);
    }
  };

  const nextTrack = () => {
    if (currentTrackIndex < currentPlaylist.length - 1) {
      setCurrentTrackIndex(currentTrackIndex + 1);
    } else {
      setCurrentTrackIndex(0);
    }
  };

  const prevTrack = () => {
    if (currentTrackIndex > 0) {
      setCurrentTrackIndex(currentTrackIndex - 1);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark"
          ? "dark bg-gray-900 text-white"
          : "bg-gray-100 text-gray-900"
      }`}
    >
      <Header theme={theme} toggleTheme={toggleTheme} />
      <div className="max-w-4xl mx-auto p-5 space-y-6">
        <UploadComponent tracks={tracks} setTracks={setTracks} />
        <SearchComponent
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        <PlaylistComponent
          filteredTracks={filteredTracks}
          currentPlaylist={currentPlaylist}
          addToPlaylist={addToPlaylist}
        />
        <PlayerComponent
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          nextTrack={nextTrack}
          prevTrack={prevTrack}
          volume={volume}
          setVolume={setVolume}
          currentPlaylist={currentPlaylist}
          currentTrackIndex={currentTrackIndex}
        />
      </div>
    </div>
  );
}

export default App;
