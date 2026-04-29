import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, onEdit, onDelete }) => {
  const handleEdit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onEdit(movie);
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const id = movie.id != null ? Number(movie.id) : NaN;
    if (!Number.isFinite(id)) {
      console.error('MovieCard: invalid movie id', movie);
      return;
    }
    onDelete(id);
  };

  return (
    <div className="movie-card">
      <div className="movie-header">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-actions">
          <button
            type="button"
            className="btn-icon btn-edit"
            onClick={handleEdit}
            aria-label="Edit movie"
            title="Edit movie"
          >
            Edit
          </button>
          <button
            type="button"
            className="btn-icon btn-delete"
            onClick={handleDelete}
            aria-label="Delete movie"
            title="Delete movie"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="movie-details">
        <div className="movie-detail-item">
          <span className="detail-label">Director:</span>
          <span className="detail-value">{movie.director}</span>
        </div>
        <div className="movie-detail-item">
          <span className="detail-label">Year:</span>
          <span className="detail-value">{movie.year}</span>
        </div>
        <div className="movie-detail-item">
          <span className="detail-label">Genre:</span>
          <span className="detail-value genre-badge">{movie.genre}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
