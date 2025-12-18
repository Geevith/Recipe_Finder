import React, { useState, useEffect, useCallback } from 'react';
import RecipeCard from '../components/RecipeCard';
import { getAllRecipes } from '../api/recipeService';
import mockRecipes from '../utils/mockData';
import './RecipeList.css';

const RecipeList = ({ searchTerm, filters }) => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllRecipes();
      const recipeList = data.content || data;
      setRecipes(recipeList);
      setFilteredRecipes(recipeList); // Initialize filtered recipes
    } catch (err) {
      console.error('Error fetching recipes:', err);
      // Fallback to mock data
      setRecipes(mockRecipes);
      setFilteredRecipes(mockRecipes);
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  const filterRecipes = useCallback(() => {
    if (!recipes.length) return;

    let filtered = recipes.filter(recipe => {
      const matchesSearch = !searchTerm ||
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDifficulty = !filters.difficulty || recipe.difficulty === filters.difficulty;

      return matchesSearch && matchesDifficulty;
    });

    setFilteredRecipes(filtered);
  }, [searchTerm, filters, recipes]);

  useEffect(() => {
    fetchRecipes();
  }, []);

  useEffect(() => {
    filterRecipes();
  }, [filterRecipes]);

  if (loading) {
    return (
      <div className="recipe-list-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading recipes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recipe-list-container">
        <div className="error-message">
          <h2>⚠️ Error</h2>
          <p>{error}</p>
          <button onClick={fetchRecipes} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="recipe-list-container">
      {filteredRecipes.length === 0 ? (
        <div className="no-recipes">
          <h2>No recipes found</h2>
          <p>Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="recipe-grid">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecipeList;
