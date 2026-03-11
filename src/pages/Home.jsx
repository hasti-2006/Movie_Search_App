import React from 'react';
import MovieList from '../components/MovieList';

const Home = ({ addToFavorites, removeFromFavorites, favorites }) => {
  return (
    <div className="home-page">
      <h1 className="page-title">Movie Search</h1>
      <p className="page-description">Search for your favorite movies and add them to your favorites list!</p>
      <MovieList 
        addToFavorites={addToFavorites} 
        removeFromFavorites={removeFromFavorites}
        favorites={favorites}
      />
    </div>
  );
};

export default Home;
