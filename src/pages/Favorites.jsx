import React from 'react';
import MovieCard from '../components/MovieCard';

const Favorites = ({ favorites, removeFromFavorites }) => {
  return (
    <div className="favorites-page">
      <h1 className="page-title">My Favorites</h1>
      <p className="page-description">
        {favorites.length === 0 
          ? "You haven't added any movies to your favorites yet!" 
          : `You have ${favorites.length} favorite movie${favorites.length !== 1 ? 's' : ''}`
        }
      </p>
      
      {favorites.length > 0 && (
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              addToFavorites={() => {}}
              removeFromFavorites={removeFromFavorites}
              favorites={favorites}
            />
          ))}
        </div>
      )}

      {favorites.length === 0 && (
        <div className="no-favorites">
          <p>Start searching for movies and add them to your favorites!</p>
        </div>
      )}
    </div>
  );
};

export default Favorites;
