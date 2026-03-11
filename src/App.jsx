import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import useFavorites from './hooks/useFavorites';
import './App.css';

function App() {
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="nav-logo">Movie Search</h1>
            <div className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/favorites" className="nav-link">
                Favorites 
                {favorites.length > 0 && (
                  <span className="favorites-count">({favorites.length})</span>
                )}
              </Link>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  addToFavorites={addToFavorites} 
                  removeFromFavorites={removeFromFavorites}
                  favorites={favorites}
                />
              } 
            />
            <Route 
              path="/favorites" 
              element={
                <Favorites 
                  favorites={favorites} 
                  removeFromFavorites={removeFromFavorites} 
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
