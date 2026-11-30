import React from "react";

import "./Filter.css";

function Filter({
  titleSearch,
  setTitleSearch,
  minimumRating,
  setMinimumRating,
}) {
  return (
    <div className="control-card filter-card">
      <div className="control-title">FILTER MOVIES</div>
      <label className="field-label" htmlFor="movie-search">
        Search by title
      </label>
      <input
        id="movie-search"
        type="search"
        placeholder="Try Inception..."
        value={titleSearch}
        onChange={(event) => setTitleSearch(event.target.value)}
      />
      <label className="field-label" htmlFor="rating-filter">
        Minimum rating
      </label>
      <select
        id="rating-filter"
        value={minimumRating}
        onChange={(event) => setMinimumRating(event.target.value)}
      >
        <option value="0">All ratings</option>
        <option value="5">5+ stars</option>
        <option value="6">6+ stars</option>
        <option value="7">7+ stars</option>
        <option value="8">8+ stars</option>
        <option value="9">9+ stars</option>
      </select>
    </div>
  );
}

export default Filter;
