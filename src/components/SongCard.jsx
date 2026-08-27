import React from "react";
import { FiHeart, FiPlay, FiPlus } from "react-icons/fi";

export default function SongCard({
  song,
  isLiked,
  onLike,
  onPlay,
  onAdd,
}) {
  return (
    <div className="song-card">
      <div className="song-image">
        <img src={song.image} alt={song.title} />

        <button
          className="play-overlay"
          onClick={() => onPlay(song)}
        >
          <FiPlay />
        </button>
      </div>

      <div className="song-info">
        <div>
          <h3>{song.title}</h3>
          <p>{song.artist}</p>
        </div>

        <div className="song-actions">
          <button
            className={`small-action ${
              isLiked ? "liked" : ""
            }`}
            onClick={() => onLike(song.id)}
          >
            <FiHeart />
          </button>

          <button
            className="small-action"
            onClick={() => onAdd(song)}
          >
            <FiPlus />
          </button>
        </div>
      </div>

      <div className="song-bottom">
        <span>{song.genre}</span>
        <span>{song.duration}</span>
      </div>
    </div>
  );
}