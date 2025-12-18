import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getRecipeById } from '../api/recipeService';
import recipes from '../utils/mockData';
import './RecipeDetail.css';

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getRecipeById(id);
        setRecipe(data);
      } catch (err) {
        console.error('Error fetching recipe:', err);
        // Fallback to mock data
        const foundRecipe = recipes.find(r => r.id === parseInt(id));
        if (foundRecipe) {
          setRecipe(foundRecipe);
          setError(null);
        } else {
          setError('Recipe not found.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const handleIngredientCheck = (index) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return '#27ae60';
      case 'medium': return '#f39c12';
      case 'hard': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  if (loading) {
    return (
      <div className="recipe-detail-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading recipe...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recipe-detail-container">
        <div className="error-message">
          <h2>⚠️ Error</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="recipe-detail-container">
        <div className="error-message">
          <h2>Recipe not found</h2>
          <p>The recipe you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recipe-detail-container">
      <div className="recipe-detail-header">
        <div className="recipe-detail-image">
          <img src={recipe.image} alt={recipe.title} />
        </div>

        <div className="recipe-detail-info">
          <h1>{recipe.title}</h1>

          <div className="recipe-meta">
            <span
              className="recipe-difficulty"
              style={{ backgroundColor: getDifficultyColor(recipe.difficulty) }}
            >
              {recipe.difficulty}
            </span>
            <span className="recipe-category">{recipe.category}</span>
            {recipe.rating && (
              <span className="recipe-rating">⭐ {recipe.rating}</span>
            )}
            <span className="recipe-time">⏱ {recipe.cookingTime} mins</span>
          </div>

          <p className="recipe-description">{recipe.description}</p>

          {recipe.nutrition && (
            <div className="recipe-nutrition">
              <h3>Nutrition Info</h3>
              <div className="nutrition-grid">
                <div className="nutrition-item">
                  <span className="nutrition-value">{recipe.nutrition.calories}</span>
                  <span className="nutrition-label">Calories</span>
                </div>
                <div className="nutrition-item">
                  <span className="nutrition-value">{recipe.nutrition.protein}g</span>
                  <span className="nutrition-label">Protein</span>
                </div>
                <div className="nutrition-item">
                  <span className="nutrition-value">{recipe.nutrition.carbs}g</span>
                  <span className="nutrition-label">Carbs</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="recipe-detail-content">
        <div className="recipe-ingredients">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="ingredient-item">
                <label className="ingredient-label">
                  <input
                    type="checkbox"
                    checked={checkedIngredients[index] || false}
                    onChange={() => handleIngredientCheck(index)}
                  />
                  <span className="ingredient-text">
                    <strong>{ingredient.name}</strong> - {ingredient.quantity}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="recipe-instructions">
          <h2>Instructions</h2>
          <ol className="instructions-list">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="instruction-item">
                {instruction}
              </li>
            ))}
          </ol>
        </div>

        <div className="recipe-actions">
          <button className="mark-cooked-btn">Mark as Cooked</button>
          <button className="print-btn">Print Recipe</button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
