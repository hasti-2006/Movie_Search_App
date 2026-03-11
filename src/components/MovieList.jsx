import React, { useState } from 'react';
import MovieCard from './MovieCard';
import SearchBar from './SearchBar';

const MovieList = ({ addToFavorites, removeFromFavorites, favorites }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearchResults = (results) => {
    setMovies(results);
  };

  return (
    <div className="movie-list">
      <SearchBar 
        onSearchResults={handleSearchResults}
        loading={loading}
        setLoading={setLoading}
        error={error}
        setError={setError}
      />

      {loading && <div className="loading">Searching...</div>}
      {error && <div className="error">{error}</div>}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            addToFavorites={addToFavorites}
            removeFromFavorites={removeFromFavorites}
            favorites={favorites}
          />
        ))}
      </div>

      {!loading && !error && movies.length === 0 && (
        <div className="no-results">Start searching for movies!</div>
      )}
    </div>
  );
};

export default MovieList;
