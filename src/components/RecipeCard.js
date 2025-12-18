import React from 'react';
import { Link } from 'react-router-dom';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return '#27ae60';
      case 'medium': return '#f39c12';
      case 'hard': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  return (
    <div className="recipe-card">
      <div className="recipe-image">
        <img src={recipe.imageUrl} alt={recipe.title} />
        <div className="recipe-overlay">
          <span className="recipe-time">⏱ {recipe.cookingTime} mins</span>
        </div>
      </div>

      <div className="recipe-content">
        <h3 className="recipe-title">{recipe.title}</h3>

        <div className="recipe-meta">
          <span
            className="recipe-difficulty"
            style={{ backgroundColor: getDifficultyColor(recipe.difficulty) }}
          >
            {recipe.difficulty}
          </span>
        </div>

        <p className="recipe-description">
          {recipe.description.length > 100
            ? `${recipe.description.substring(0, 100)}...`
            : recipe.description
          }
        </p>

        <Link to={`/recipe/${recipe.id}`} className="view-recipe-btn">
          View Recipe
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;
