// src/components/UploadComponent.js
import React, { useState } from "react";

const UploadComponent = ({ tracks, setTracks }) => {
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
    <div className="upload-section">
      <h2>Upload Music</h2>
      <form onSubmit={handleUpload}>
        <input
          type="text"
          placeholder="Track Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />
        <input
          type="file"
          accept="audio/*"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />
        <button type="submit">Upload</button>
      </form>
    </div>
  );
};

export default UploadComponent;
