import React from "react";
import { useState } from "react";
import "./AddMovie.css";

const emptyMovie = { title: "", description: "", posterURL: "", rating: "" };

function AddMovie({ onAddMovie }) {
  const [movieForm, setMovieForm] = useState(emptyMovie);
  const [formError, setFormError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setMovieForm((previousForm) => ({ ...previousForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const rating = Number(movieForm.rating);

    if (
      !movieForm.title.trim() ||
      !movieForm.description.trim() ||
      !movieForm.posterURL.trim()
    ) {
      setFormError("Please fill in every field.");
      return;
    }
    if (!Number.isFinite(rating) || rating < 0 || rating > 10) {
      setFormError("Rating must be a number from 0 to 10.");
      return;
    }

    onAddMovie({ ...movieForm, title: movieForm.title.trim(), rating });
    setMovieForm(emptyMovie);
    setFormError("");
  }

  return (
    <form className="control-card add-movie-card" onSubmit={handleSubmit}>
      <div className="control-title">ADD TO YOUR COLLECTION</div>
      <div className="form-grid">
        <div>
          <label className="field-label" htmlFor="new-title">
            Movie title
          </label>
          <input
            id="new-title"
            name="title"
            value={movieForm.title}
            onChange={handleChange}
            placeholder="Movie name"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="new-rating">
            Rating / 10
          </label>
          <input
            id="new-rating"
            name="rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={movieForm.rating}
            onChange={handleChange}
            placeholder="8.5"
          />
        </div>
      </div>
      <label className="field-label" htmlFor="new-poster">
        Poster image URL
      </label>
      <input
        id="new-poster"
        name="posterURL"
        type="url"
        value={movieForm.posterURL}
        onChange={handleChange}
        placeholder="https://example.com/poster.jpg"
      />
      <label className="field-label" htmlFor="new-description">
        Description
      </label>
      <textarea
        id="new-description"
        name="description"
        rows="2"
        value={movieForm.description}
        onChange={handleChange}
        placeholder="A short description..."
      />
      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}
      <button className="add-button" type="submit">
        ＋ Add movie
      </button>
    </form>
  );
}

export default AddMovie;
