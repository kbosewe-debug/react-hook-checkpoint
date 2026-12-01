import React from "react";
import { Link, useParams } from "react-router-dom";

import "./MovieDetails.css";

function MovieDetails({ movies }) {
  const { id } = useParams();

  const movie = movies.find((item) => item.id === Number(id));

  if (!movie) {
    return (
      <div className="movie-details">
        <h2>Movie not found</h2>

        <Link to="/" className="back-button">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="movie-details">
      <Link to="/" className="back-button">
        ← Back to Home
      </Link>

      <h1>{movie.title}</h1>

      <img src={movie.posterURL} alt={movie.title} className="details-poster" />

      <p className="details-rating">⭐ Rating: {movie.rating}</p>

      <h2>Description</h2>
      <p className="details-description">{movie.description}</p>

      <h2>Trailer</h2>

      <div className="trailer-container">
        <iframe
          src={movie.trailerLink}
          title={`${movie.title} trailer`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default MovieDetails;
