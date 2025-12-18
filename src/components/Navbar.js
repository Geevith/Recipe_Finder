import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ onSearch, onFilterToggle }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    onSearch(term);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          RecipeApp
        </Link>

        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        <div className="navbar-actions">
          <Link to="/fridge-check" className="fridge-check-btn">
            Fridge Check
          </Link>
          <button
            className="filter-btn"
            onClick={onFilterToggle}
          >
            Filters
          </button>
          <Link to="/add-recipe" className="add-recipe-btn">
            Add Recipe
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
