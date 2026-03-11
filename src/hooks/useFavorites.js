import { useState, useEffect, useCallback } from 'react';

const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = localStorage.getItem('movieFavorites');
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (error) {
        console.error('Error parsing favorites from localStorage:', error);
        localStorage.removeItem('movieFavorites');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('movieFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = useCallback((movie) => {
    setFavorites(prevFavorites => {
      const isAlreadyFavorite = prevFavorites.some(
        favorite => favorite.imdbID === movie.imdbID
      );

      if (isAlreadyFavorite) {
        return prevFavorites;
      }

      return [...prevFavorites, movie];
    });
  }, []);

  const removeFromFavorites = useCallback((movie) => {
    setFavorites(prevFavorites => 
      prevFavorites.filter(favorite => favorite.imdbID !== movie.imdbID)
    );
  }, []);

  return {
    favorites,
    addToFavorites,
    removeFromFavorites
  };
};

export default useFavorites;
