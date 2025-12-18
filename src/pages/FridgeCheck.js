import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { searchRecipesByIngredients } from '../api/recipeService';
import recipes from '../utils/mockData';
import RecipeCard from '../components/RecipeCard';
import './FridgeCheck.css';

const FridgeCheck = () => {
  const [ingredients, setIngredients] = useState(['']);
  const [matchingRecipes, setMatchingRecipes] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleIngredientChange = (index, value) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
  };

  const addIngredient = () => {
    if (ingredients.length < 5) {
      setIngredients([...ingredients, '']);
    }
  };

  const removeIngredient = (index) => {
    if (ingredients.length > 1) {
      const newIngredients = ingredients.filter((_, i) => i !== index);
      setIngredients(newIngredients);
    }
  };

  const findRecipes = async () => {
    const userIngredients = ingredients
      .filter(ing => ing.trim())
      .map(ing => ing.toLowerCase().trim());

    if (userIngredients.length === 0) return;

    setIsSearching(true);
    setSearched(true);

    try {
      const matches = await searchRecipesByIngredients(userIngredients);
      setMatchingRecipes(matches);
    } catch (error) {
      console.error('Error searching recipes:', error);
      // Fallback to mock data search
      const matches = recipes.map(recipe => {
        const recipeIngredients = recipe.ingredients.map(ing =>
          ing.name.toLowerCase().trim()
        );

        let matchedCount = 0;
        userIngredients.forEach(userIng => {
          if (recipeIngredients.some(recipeIng => recipeIng.includes(userIng))) {
            matchedCount++;
          }
        });

        const matchPercentage = Math.round((matchedCount / recipeIngredients.length) * 100);

        return {
          ...recipe,
          matchedIngredients: matchedCount,
          totalIngredients: recipeIngredients.length,
          matchPercentage
        };
      }).filter(recipe => recipe.matchedIngredients > 0)
        .sort((a, b) => b.matchPercentage - a.matchPercentage);

      setMatchingRecipes(matches);
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setIngredients(['']);
    setMatchingRecipes([]);
    setSearched(false);
  };

  return (
    <div className="fridge-check-container">
      <h1>Fridge Check</h1>
      <p className="fridge-description">
        Enter ingredients you have available and we'll find recipes you can make!
      </p>

      <div className="fridge-input-section">
        <h2>What do you have?</h2>

        <div className="ingredients-input">
          {ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-input-row">
              <input
                type="text"
                placeholder={`Ingredient ${index + 1}`}
                value={ingredient}
                onChange={(e) => handleIngredientChange(index, e.target.value)}
                className="ingredient-input"
              />
              {ingredients.length > 1 && (
                <button
                  type="button"
                  className="remove-ingredient-btn"
                  onClick={() => removeIngredient(index)}
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="input-actions">
          {ingredients.length < 5 && (
            <button type="button" className="add-ingredient-btn" onClick={addIngredient}>
              + Add Ingredient
            </button>
          )}

          <div className="search-actions">
            <button
              type="button"
              className="find-recipes-btn"
              onClick={findRecipes}
              disabled={isSearching || ingredients.every(ing => !ing.trim())}
            >
              {isSearching ? 'Searching...' : 'Find Recipes'}
            </button>
            <button type="button" className="clear-btn" onClick={clearSearch}>
              Clear
            </button>
          </div>
        </div>
      </div>

      {searched && (
        <div className="results-section">
          <h2>Matching Recipes</h2>

          {isSearching ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p>Finding recipes...</p>
            </div>
          ) : matchingRecipes.length === 0 ? (
            <div className="no-results">
              <h3>No recipes found</h3>
              <p>Try different ingredients or add more items to your fridge.</p>
            </div>
          ) : (
            <>
              <div className="recipe-grid">
                {matchingRecipes.map(recipe => (
                  <div key={recipe.id} className="recipe-match-card">
                    <RecipeCard recipe={recipe} />
                    <div className="match-info">
                      <span className="match-percentage">
                        {recipe.matchPercentage}% match
                      </span>
                      <span className="match-details">
                        ({recipe.matchedIngredients}/{recipe.totalIngredients} ingredients)
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="results-summary">
                <p>Found {matchingRecipes.length} recipe{matchingRecipes.length !== 1 ? 's' : ''} that match your ingredients!</p>
                <Link to="/" className="browse-all-link">
                  Browse All Recipes →
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default FridgeCheck;
