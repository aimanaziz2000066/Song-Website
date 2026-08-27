import React, { useMemo, useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import SongCard from "./components/SongCard";
import Player from "./components/Player";
import Playlist from "./components/Playlist";

import song1 from "./assets/song1.jpg";
import song2 from "./assets/song2.jpg";
import song3 from "./assets/song3.jpg";
import song4 from "./assets/song4.jpg";
import song5 from "./assets/song5.jpg";
import song6 from "./assets/song6.jpg";

const songs = [
  {
    id: 1,
    title: "Midnight Dreams",
    artist: "Alex Morgan",
    genre: "Pop",
    duration: "3:45",
    image: song1,
  },
  {
    id: 2,
    title: "Neon Lights",
    artist: "Luna Ray",
    genre: "Electronic",
    duration: "4:12",
    image: song2,
  },
  {
    id: 3,
    title: "Lost In Time",
    artist: "Daniel West",
    genre: "Rock",
    duration: "3:28",
    image: song3,
  },
  {
    id: 4,
    title: "Ocean Eyes",
    artist: "Mia Stone",
    genre: "Chill",
    duration: "4:05",
    image: song4,
  },
  {
    id: 5,
    title: "Golden Hour",
    artist: "James Carter",
    genre: "Jazz",
    duration: "3:56",
    image: song5,
  },
  {
    id: 6,
    title: "Electric Soul",
    artist: "Nova Lee",
    genre: "Electronic",
    duration: "4:21",
    image: song6,
  },
];

const genres = [
  "All",
  "Pop",
  "Rock",
  "Electronic",
  "Chill",
  "Jazz",
];

export default function App() {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("Home");
  const [genre, setGenre] = useState("All");

  const [liked, setLiked] = useState([]);
  const [playlist, setPlaylist] = useState([]);

  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredSongs = useMemo(() => {
    return songs.filter((song) => {
      const matchesSearch =
        song.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        song.artist
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesGenre =
        genre === "All" || song.genre === genre;

      return matchesSearch && matchesGenre;
    });
  }, [search, genre]);

  const toggleLike = (id) => {
    setLiked((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const playSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const addToPlaylist = (song) => {
    setPlaylist((prev) => {
      if (prev.some((item) => item.id === song.id)) {
        return prev;
      }

      return [...prev, song];
    });
  };

  const removeFromPlaylist = (id) => {
    setPlaylist((prev) =>
      prev.filter((song) => song.id !== id)
    );
  };

  const nextSong = () => {
    if (!currentSong) return;

    const index = songs.findIndex(
      (song) => song.id === currentSong.id
    );

    const nextIndex =
      index === songs.length - 1 ? 0 : index + 1;

    setCurrentSong(songs[nextIndex]);
    setIsPlaying(true);
  };

  const previousSong = () => {
    if (!currentSong) return;

    const index = songs.findIndex(
      (song) => song.id === currentSong.id
    );

    const previousIndex =
      index === 0 ? songs.length - 1 : index - 1;

    setCurrentSong(songs[previousIndex]);
    setIsPlaying(true);
  };

  const displaySongs =
    active === "Liked Songs"
      ? filteredSongs.filter((song) =>
          liked.includes(song.id)
        )
      : filteredSongs;

  return (
    <div className="app">

      <Navbar
        search={search}
        setSearch={setSearch}
      />

      <div className="layout">

        <Sidebar
          active={active}
          setActive={setActive}
        />

        <main className="main-content">

          {active === "Playlist" ? (
            <Playlist
              playlist={playlist}
              onPlay={playSong}
              onRemove={removeFromPlaylist}
            />
          ) : (
            <>
              {/* HERO */}

              <section className="music-hero">

                <div className="hero-content">

                  <p className="hero-small">
                    YOUR MUSIC. YOUR MOMENT.
                  </p>

                  <h1>
                    Feel the
                    <span> Music.</span>
                  </h1>

                  <p className="hero-text">
                    Discover new sounds, find your favorite
                    artists and create the perfect soundtrack
                    for every moment.
                  </p>

                  <button
                    className="start-button"
                    onClick={() =>
                      document
                        .getElementById("songs")
                        ?.scrollIntoView()
                    }
                  >
                    Start Listening
                  </button>

                </div>

                <div className="hero-disc">
                  <div className="disc-center">
                    ♪
                  </div>
                </div>

              </section>

              {/* GENRES */}

              <section className="genres-section">

                <div className="section-heading">
                  <div>
                    <p>EXPLORE</p>
                    <h2>Browse by Genre</h2>
                  </div>
                </div>

                <div className="genre-buttons">

                  {genres.map((item) => (
                    <button
                      key={item}
                      className={
                        genre === item
                          ? "genre active"
                          : "genre"
                      }
                      onClick={() =>
                        setGenre(item)
                      }
                    >
                      {item}
                    </button>
                  ))}

                </div>

              </section>

              {/* SONGS */}

              <section
                className="songs-section"
                id="songs"
              >

                <div className="section-heading">

                  <div>
                    <p>DISCOVER</p>

                    <h2>
                      {active === "Liked Songs"
                        ? "Liked Songs"
                        : "Popular Tracks"}
                    </h2>
                  </div>

                  <span className="song-count">
                    {displaySongs.length} songs
                  </span>

                </div>

                {displaySongs.length === 0 ? (
                  <div className="empty-playlist">
                    <h3>No songs found</h3>

                    <p>
                      Try another search or category.
                    </p>
                  </div>
                ) : (
                  <div className="song-grid">

                    {displaySongs.map((song) => (
                      <SongCard
                        key={song.id}
                        song={song}
                        isLiked={liked.includes(song.id)}
                        onLike={toggleLike}
                        onPlay={playSong}
                        onAdd={addToPlaylist}
                      />
                    ))}

                  </div>
                )}

              </section>
            </>
          )}

        </main>
      </div>

      <Player
        currentSong={currentSong}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        onNext={nextSong}
        onPrevious={previousSong}
      />

    </div>
  );
}