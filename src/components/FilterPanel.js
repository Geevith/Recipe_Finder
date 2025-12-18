import React from 'react';
import './FilterPanel.css';

const FilterPanel = ({ filters, onFilterChange, onClose }) => {
  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'];
  const difficulties = ['Easy', 'Medium', 'Hard'];

  const handleCategoryChange = (category) => {
    onFilterChange({
      ...filters,
      category: filters.category === category ? '' : category
    });
  };

  const handleDifficultyChange = (difficulty) => {
    onFilterChange({
      ...filters,
      difficulty: filters.difficulty === difficulty ? '' : difficulty
    });
  };

  const clearFilters = () => {
    onFilterChange({ category: '', difficulty: '' });
  };

  return (
    <div className="filter-panel-overlay">
      <div className="filter-panel">
        <div className="filter-header">
          <h3>Filters</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="filter-section">
          <h4>Category</h4>
          <div className="filter-options">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-option ${filters.category === category ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <h4>Difficulty</h4>
          <div className="filter-options">
            {difficulties.map(difficulty => (
              <button
                key={difficulty}
                className={`filter-option ${filters.difficulty === difficulty ? 'active' : ''}`}
                onClick={() => handleDifficultyChange(difficulty)}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-actions">
          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear All
          </button>
          <button className="apply-filters-btn" onClick={onClose}>
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
