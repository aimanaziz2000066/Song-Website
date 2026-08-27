import React, { useEffect, useState } from "react";
import {
  FiSkipBack,
  FiSkipForward,
  FiPlay,
  FiPause,
  FiVolume2,
} from "react-icons/fi";

export default function Player({
  currentSong,
  isPlaying,
  setIsPlaying,
  onNext,
  onPrevious,
}) {
  const [progress, setProgress] = useState(20);
  const [volume, setVolume] = useState(80);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          onNext();
          return 0;
        }

        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, onNext]);

  if (!currentSong) {
    return (
      <div className="player">
        <div className="no-song">
          Select a song to start listening 🎵
        </div>
      </div>
    );
  }

  return (
    <div className="player">
      <div className="player-song">
        <img
          src={currentSong.image}
          alt={currentSong.title}
        />

        <div>
          <h4>{currentSong.title}</h4>
          <p>{currentSong.artist}</p>
        </div>
      </div>

      <div className="player-controls">
        <div className="control-buttons">
          <button onClick={onPrevious}>
            <FiSkipBack />
          </button>

          <button
            className="main-play"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <FiPause /> : <FiPlay />}
          </button>

          <button onClick={onNext}>
            <FiSkipForward />
          </button>
        </div>

        <div className="progress-area">
          <span>0:00</span>

          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) =>
              setProgress(Number(e.target.value))
            }
          />

          <span>3:45</span>
        </div>
      </div>

      <div className="volume-control">
        <FiVolume2 />

        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) =>
            setVolume(Number(e.target.value))
          }
        />
      </div>
    </div>
  );
}