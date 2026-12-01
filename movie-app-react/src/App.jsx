import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import MovieList from "./components/MovieList/MovieList";
import Filter from "./components/Filter/Filter";
import AddMovie from "./components/AddMovie/AddMovie";
import MovieDetails from "./components/MovieDetails/MovieDetails";

import "./App.css";
import "./components/MovieList/MovieList.css";

const startingMovies = [
  {
    id: 1,
    title: "Inception",
    description:
      "A skilled thief enters people's dreams to steal secrets and is given a mission to plant an idea.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    rating: 8.8,
    trailerLink: "https://www.youtube.com/embed/YoHD9XEInc0",
  },
  {
    id: 2,
    title: "Interstellar",
    description:
      "A team of explorers travels through a wormhole in space to find a new home for humanity.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.7,
    trailerLink: "https://www.youtube.com/embed/zSWdZVtXT7E",
  },
  {
    id: 3,
    title: "The Dark Knight",
    description:
      "Batman faces a dangerous criminal who wants to create chaos in Gotham City.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 9,
    trailerLink: "https://www.youtube.com/embed/EXeTwQWrcwY",
  },
];

function App() {
  const [movies, setMovies] = useState(startingMovies);
  const [titleSearch, setTitleSearch] = useState("");
  const [minimumRating, setMinimumRating] = useState(0);

  const filteredMovies = movies.filter((movie) => {
    const titleMatches = movie.title
      .toLowerCase()
      .includes(titleSearch.toLowerCase());

    const ratingMatches = movie.rating >= Number(minimumRating);

    return titleMatches && ratingMatches;
  });

  function handleAddMovie(newMovie) {
    const movieWithId = {
      ...newMovie,
      id: Date.now(),
    };

    setMovies((previousMovies) => [movieWithId, ...previousMovies]);
  }

  return (
    <div className="App">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>My Movie App</h1>

              <Filter
                titleSearch={titleSearch}
                setTitleSearch={setTitleSearch}
                minimumRating={minimumRating}
                setMinimumRating={setMinimumRating}
              />

              <AddMovie onAddMovie={handleAddMovie} />

              <MovieList movies={filteredMovies} />
            </>
          }
        />

        <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;
