import React from "react";
import { Link } from "react-router-dom";

import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <img src={movie.posterURL} alt={movie.title} />

        <h3>{movie.title}</h3>

        <p>{movie.description}</p>

        <p className="movie-rating"> {movie.rating}</p>
      </div>
    </Link>
  );
}

export default MovieCard;
