// src/components/UploadComponent.jsx
import React, { useState } from "react";

const UploadComponent = ({ tracks, setTracks, theme = "light" }) => {
  const [name, setName] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("");
  const [file, setFile] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();
    if (file && name && artist && genre) {
      const url = URL.createObjectURL(file);
      const newTrack = {
        id: Date.now(),
        name,
        artist,
        genre,
        file,
        url,
      };
      setTracks([...tracks, newTrack]);
      setName("");
      setArtist("");
      setGenre("");
      setFile(null);
    }
  };

  return (
    <div
      className={`p-6 rounded-lg border ${
        theme === "dark"
          ? "bg-gray-800 border-gray-600"
          : "bg-white border-gray-200"
      }`}
    >
      <h2 className="text-xl font-semibold mb-4">Upload Music</h2>
      <form onSubmit={handleUpload} className="space-y-4">
        <input
          type="text"
          placeholder="Track Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
          required
        />
        <input
          type="text"
          placeholder="Artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
          required
        />
        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
          required
        />
        <input
          type="file"
          accept="audio/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
          required
        />
        <button
          type="submit"
          className="w-full p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Upload
        </button>
      </form>
    </div>
  );
};

export default UploadComponent;
