import React from "react";

import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <div className="poster-wrap">
        <img
          className="movie-poster"
          src={movie.posterURL}
          alt={`${movie.title} movie poster`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src =
              "https://placehold.co/500x750/1b2030/a9f36e?text=Poster+Unavailable";
          }}
        />
        <span className="rating-pill">★ {Number(movie.rating).toFixed(1)}</span>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.description}</p>
      </div>
    </article>
  );
}

export default MovieCard;
