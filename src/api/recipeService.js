import axios from "axios";
import mockRecipes from '../utils/mockData';

// Get all recipes with optional search and filter parameters
export const getAllRecipes = async (params = {}) => {
  try {
    const response = await axios.get("http://localhost:8080/api/recipes", { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching recipes:', error);
    // Fallback to mock data + local storage
    const localRecipes = JSON.parse(localStorage.getItem('addedRecipes') || '[]');
    const allRecipes = [...mockRecipes, ...localRecipes];
    // Apply filters if any
    let filtered = allRecipes;
    if (params.search) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(params.search.toLowerCase()) ||
        recipe.description.toLowerCase().includes(params.search.toLowerCase())
      );
    }
    return { content: filtered };
  }
};

// Get recipe by ID
export const getRecipeById = async (id) => {
  try {
    const response = await axios.get(`http://localhost:8080/api/recipes/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching recipe:', error);
    // Fallback: search in mock data + local storage
    const localRecipes = JSON.parse(localStorage.getItem('addedRecipes') || '[]');
    const allRecipes = [...mockRecipes, ...localRecipes];
    const recipe = allRecipes.find(r => r.id === id);
    if (recipe) {
      return recipe;
    }
    throw new Error('Recipe not found');
  }
};

// Add new recipe
export const addRecipe = async (recipe) => {
  try {
    const response = await axios.post("http://localhost:8080/api/recipes", recipe);
    return response.data;
  } catch (error) {
    console.error('Error adding recipe:', error);
    // Fallback: save to localStorage
    const localRecipes = JSON.parse(localStorage.getItem('addedRecipes') || '[]');
    const newRecipe = { ...recipe, id: Date.now() }; // Simple ID generation
    localRecipes.push(newRecipe);
    localStorage.setItem('addedRecipes', JSON.stringify(localRecipes));
    return newRecipe;
  }
};

// Update recipe
export const updateRecipe = async (id, recipeData) => {
  try {
    const response = await axios.put(`http://localhost:8080/api/recipes/${id}`, recipeData);
    return response.data;
  } catch (error) {
    console.error('Error updating recipe:', error);
    throw error;
  }
};

// Delete recipe
export const deleteRecipe = async (id) => {
  try {
    const response = await axios.delete(`http://localhost:8080/api/recipes/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting recipe:', error);
    throw error;
  }
};

// Search recipes by ingredients (Fridge Check)
export const searchRecipesByIngredients = async (ingredients) => {
  try {
    const response = await axios.post("http://localhost:8080/api/recipes/search-by-ingredients", {
      ingredients: ingredients
    });
    return response.data;
  } catch (error) {
    console.error('Error searching recipes by ingredients:', error);
    throw error;
  }
};

// Upload image
export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  try {
    const response = await axios.post(
      "http://localhost:8080/api/recipes/images/upload",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return response.data; // returns image URL
  } catch (err) {
    console.error("Error uploading image:", err);
    throw err;
  }
};
