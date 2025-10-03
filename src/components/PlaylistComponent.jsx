// src/components/PlaylistComponent.jsx
import React from "react";

const PlaylistComponent = ({
  filteredTracks,
  currentPlaylist,
  addToPlaylist,
  theme, // Add theme as a prop
}) => {
  return (
    <div
      className={`p-6 rounded-lg border flex-1 overflow-y-auto max-h-96 ${
        theme === "dark"
          ? "bg-gray-800 border-gray-600"
          : "bg-white border-gray-200"
      }`}
    >
      <h2 className="text-xl font-semibold mb-4">Available Tracks</h2>
      <ul className="space-y-2 mb-6">
        {filteredTracks.map((track) => (
          <li
            key={track.id}
            className={`flex justify-between items-center p-3 rounded ${
              currentPlaylist.includes(track.id)
                ? "bg-green-100 dark:bg-green-900"
                : ""
            }`}
          >
            <span className="font-medium">
              {track.name} by {track.artist} ({track.genre})
            </span>
            <button
              onClick={() => addToPlaylist(track.id)}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
            >
              Add to Playlist
            </button>
          </li>
        ))}
      </ul>
      <h3 className="text-lg font-semibold mb-2">Current Playlist</h3>
      <ul className="space-y-1">
        {currentPlaylist.map((id) => {
          const track = filteredTracks.find((t) => t.id === id);
          return track ? (
            <li
              key={id}
              className="p-2 bg-gray-100 dark:bg-gray-700 rounded text-sm"
            >
              {track.name} by {track.artist}
            </li>
          ) : null;
        })}
      </ul>
    </div>
  );
};

export default PlaylistComponent;
