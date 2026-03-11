import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearchResults, loading, setLoading, error, setError }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const searchMovies = async (query) => {
    if (!query.trim()) {
      onSearchResults([]);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `http://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=2cde6752`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }

      const data = await response.json();

      if (data.Response === 'True') {
        onSearchResults(data.Search || []);
      } else {
        onSearchResults([]);
        setError(data.Error || 'No movies found');
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      onSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchClick = () => {
    if (searchQuery.trim()) {
      searchMovies(searchQuery);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearchClick();
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search for movies..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyPress={handleKeyPress}
        className="search-input"
      />
      <button 
        onClick={handleSearchClick}
        disabled={loading}
        className="search-button"
      >
        {loading ? 'Searching...' : 'Search'}
      </button>
    </div>
  );
};

export default SearchBar;
