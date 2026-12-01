import React, { useState } from "react";
import "./AddMovie.css";

function AddMovie({ onAddMovie }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [trailerURL, setTrailerURL] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title || !description || !posterURL || !trailerURL || !rating) {
      alert("Please fill in all the fields.");
      return;
    }

    const newMovie = {
      id: Date.now(),
      title: title,
      description: description,
      posterURL: posterURL,
      trailerURL: trailerURL,
      rating: Number(rating),
    };

    onAddMovie(newMovie);

    setTitle("");
    setDescription("");
    setPosterURL("");
    setTrailerURL("");
    setRating("");
  };

  return (
    <form className="add-movie-form" onSubmit={handleSubmit}>
      <h2 className="add-movie-heading">Add a New Movie</h2>

      <input
        className="add-movie-input"
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <textarea
        className="add-movie-input add-movie-description"
        placeholder="Movie description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <input
        className="add-movie-input"
        type="url"
        placeholder="Poster image URL"
        value={posterURL}
        onChange={(event) => setPosterURL(event.target.value)}
      />

      <input
        className="add-movie-input"
        type="url"
        placeholder="YouTube trailer embed URL"
        value={trailerURL}
        onChange={(event) => setTrailerURL(event.target.value)}
      />

      <input
        className="add-movie-input"
        type="number"
        placeholder="Rating (1–5)"
        min="1"
        max="5"
        value={rating}
        onChange={(event) => setRating(event.target.value)}
      />

      <button className="add-movie-button" type="submit">
        Add Movie
      </button>
    </form>
  );
}

export default AddMovie;
