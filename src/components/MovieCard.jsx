import React from 'react';

const MovieCard = ({ movie, addToFavorites, removeFromFavorites, favorites }) => {
  const { Title, Year, Poster, imdbID } = movie;

  const isFavorite = favorites.some(fav => fav.imdbID === imdbID);

  const handleAddToFavorites = () => {
    addToFavorites(movie);
  };

  const handleRemoveFromFavorites = () => {
    removeFromFavorites(movie);
  };

  return (
    <div className="movie-card">
      <div className="movie-poster">
        {Poster !== "N/A" ? (
          <img src={Poster} alt={Title} />
        ) : (
          <div className="no-poster">No Poster Available</div>
        )}
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{Title}</h3>
        <p className="movie-year">{Year}</p>
        <button 
          className={isFavorite ? "remove-favorites-btn" : "add-favorites-btn"}
          onClick={isFavorite ? handleRemoveFromFavorites : handleAddToFavorites}
        >
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
