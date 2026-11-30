import React from "react";
import { useEffect, useMemo, useState } from "react";
import Filter from "./components/Filter/Filter.jsx";
import AddMovie from "./components/AddMovie/AddMovie.jsx";
import MovieList from "./components/MovieList/MovieList.jsx";
import "./App.css";

const startingMovies = [
  {
    id: 1,
    title: "Inception",
    description:
      "A skilled thief enters dreams to steal secrets and is offered a chance at redemption.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    rating: 8.8,
  },
  {
    id: 2,
    title: "Interstellar",
    description:
      "A team of explorers travels beyond this galaxy to find a future for humanity.",
    posterURL: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6Mxe6n8S.jpg",
    rating: 8.7,
  },
  {
    id: 3,
    title: "Black Panther",
    description:
      "A new king must protect his nation and decide what kind of leader he will be.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
    rating: 7.3,
  },
  {
    id: 4,
    title: "Spider-Man: Into the Spider-Verse",
    description:
      "A teenager discovers that there is more than one person who can wear the mask.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    rating: 8.4,
  },
];

function App() {
  const [movies, setMovies] = useState(() => {
    try {
      const savedMovies = localStorage.getItem("cinescope-movies");
      return savedMovies ? JSON.parse(savedMovies) : startingMovies;
    } catch {
      return startingMovies;
    }
  });
  const [titleSearch, setTitleSearch] = useState("");
  const [minimumRating, setMinimumRating] = useState("0");

  // Save the collection so newly added movies remain after a page refresh.
  useEffect(() => {
    try {
      localStorage.setItem("cinescope-movies", JSON.stringify(movies));
    } catch {
      // The app still works for this session if browser storage is unavailable.
    }
  }, [movies]);

  // useMemo recalculates the filtered list when movies or filters change.
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const titleMatches = movie.title
        .toLowerCase()
        .includes(titleSearch.trim().toLowerCase());
      const ratingMatches = movie.rating >= Number(minimumRating);
      return titleMatches && ratingMatches;
    });
  }, [movies, titleSearch, minimumRating]);

  function handleAddMovie(newMovie) {
    setMovies((previousMovies) => [
      { ...newMovie, id: Date.now() },
      ...previousMovies,
    ]);
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-topline">YOUR PERSONAL MOVIE COLLECTION</div>
        <h1>
          Find your next <span>favorite film.</span>
        </h1>
        <p>Discover, filter and keep track of movies worth watching.</p>
        <div className="hero-stats">
          <div>
            <strong>{movies.length}</strong>
            <span>Movies in collection</span>
          </div>
          <div>
            <strong>{filteredMovies.length}</strong>
            <span>Matching movies</span>
          </div>
        </div>
      </header>

      <section className="tools-panel" aria-label="Movie controls">
        <Filter
          titleSearch={titleSearch}
          setTitleSearch={setTitleSearch}
          minimumRating={minimumRating}
          setMinimumRating={setMinimumRating}
        />
        <AddMovie onAddMovie={handleAddMovie} />
      </section>

      <section className="collection-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2>
              Movies <span>to explore</span>
            </h2>
          </div>
          <span className="result-count">{filteredMovies.length} results</span>
        </div>
        <MovieList movies={filteredMovies} />
      </section>
      <footer>CineScope Movie App</footer>
    </main>
  );
}

export default App;
