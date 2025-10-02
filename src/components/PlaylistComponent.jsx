// src/components/PlaylistComponent.js
import React from "react";

const PlaylistComponent = ({
  filteredTracks,
  currentPlaylist,
  addToPlaylist,
}) => {
  return (
    <div className="playlist-section">
      <h2>Available Tracks</h2>
      <ul>
        {filteredTracks.map((track) => (
          <li
            key={track.id}
            className={currentPlaylist.includes(track.id) ? "in-playlist" : ""}
          >
            <strong>{track.name}</strong> by {track.artist} ({track.genre})
            <button onClick={() => addToPlaylist(track.id)}>
              Add to Playlist
            </button>
          </li>
        ))}
      </ul>
      <h3>Current Playlist</h3>
      <ul>
        {currentPlaylist.map((id) => {
          const track = filteredTracks.find((t) => t.id === id);
          return track ? (
            <li key={id}>
              {track.name} by {track.artist}
            </li>
          ) : null;
        })}
      </ul>
    </div>
  );
};

export default PlaylistComponent;
