import React from "react";
import MovieCard from "../MovieCard/MovieCard.jsx";
import "./MovieList.css";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <span>🎬</span>
        <h3>No movies found</h3>
        <p>Try changing the title search or minimum rating.</p>
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
