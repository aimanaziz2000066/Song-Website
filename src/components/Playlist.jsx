import React from "react";
import { FiTrash2, FiPlay } from "react-icons/fi";

export default function Playlist({
  playlist,
  onPlay,
  onRemove,
}) {
  return (
    <div className="playlist-section">
      <div className="section-heading">
        <div>
          <p>YOUR MUSIC</p>
          <h2>My Playlist</h2>
        </div>
      </div>

      {playlist.length === 0 ? (
        <div className="empty-playlist">
          <h3>Your playlist is empty</h3>
          <p>Add songs using the + button.</p>
        </div>
      ) : (
        <div className="playlist-list">
          {playlist.map((song) => (
            <div className="playlist-item" key={song.id}>
              <img src={song.image} alt={song.title} />

              <div className="playlist-info">
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
              </div>

              <button
                className="playlist-play"
                onClick={() => onPlay(song)}
              >
                <FiPlay />
              </button>

              <button
                className="playlist-delete"
                onClick={() => onRemove(song.id)}
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}