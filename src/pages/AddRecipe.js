import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addRecipe, uploadImage } from '../api/recipeService';
import './AddRecipe.css';

const AddRecipe = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    cookingTime: '',
    difficulty: '',
    category: '',
    image: '',
    ingredients: [{ name: '', quantity: '' }],
    instructions: ['']
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImageFile, setSelectedImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'];
  const difficulties = ['Easy', 'Medium', 'Hard'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleIngredientChange = (index, field, value) => {
    const newIngredients = [...formData.ingredients];
    newIngredients[index][field] = value;
    setFormData(prev => ({
      ...prev,
      ingredients: newIngredients
    }));
  };

  const addIngredient = () => {
    if (formData.ingredients.length < 5) {
      setFormData(prev => ({
        ...prev,
        ingredients: [...prev.ingredients, { name: '', quantity: '' }]
      }));
    }
  };

  const removeIngredient = (index) => {
    if (formData.ingredients.length > 1) {
      const newIngredients = formData.ingredients.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        ingredients: newIngredients
      }));
    }
  };

  const handleInstructionChange = (index, value) => {
    const newInstructions = [...formData.instructions];
    newInstructions[index] = value;
    setFormData(prev => ({
      ...prev,
      instructions: newInstructions
    }));
  };

  const addInstruction = () => {
    setFormData(prev => ({
      ...prev,
      instructions: [...prev.instructions, '']
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.cookingTime || formData.cookingTime <= 0) newErrors.cookingTime = 'Valid cooking time is required';
    if (!formData.difficulty) newErrors.difficulty = 'Difficulty is required';
    if (!formData.category) newErrors.category = 'Category is required';

    // Validate ingredients
    const validIngredients = formData.ingredients.filter(ing => ing.name.trim() && ing.quantity.trim());
    if (validIngredients.length === 0) {
      newErrors.ingredients = 'At least one ingredient is required';
    }

    // Validate instructions
    const validInstructions = formData.instructions.filter(inst => inst.trim());
    if (validInstructions.length === 0) {
      newErrors.instructions = 'At least one instruction is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      let imageUrl = formData.image;

      // Upload image if file is selected
      if (selectedImageFile) {
        imageUrl = await uploadImage(selectedImageFile);
      }

      // Prepare recipe data
      const recipeData = {
        ...formData,
        image: imageUrl,
        cookingTime: parseInt(formData.cookingTime),
        ingredients: formData.ingredients.filter(ing => ing.name.trim() && ing.quantity.trim()),
        instructions: formData.instructions.filter(inst => inst.trim())
      };

      // Submit recipe
      await addRecipe(recipeData);

      alert("Recipe added successfully!");
      // Success - navigate to home
      navigate('/');
    } catch (error) {
      console.error('Error saving recipe:', error);
      setErrors({ submit: 'Failed to save recipe. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-recipe-container">
      <h1>Add New Recipe</h1>

      <form onSubmit={handleSubmit} className="add-recipe-form">
        <div className="form-section">
          <h2>Basic Information</h2>

          <div className="form-group">
            <label htmlFor="title">Recipe Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className={errors.title ? 'error' : ''}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="3"
              className={errors.description ? 'error' : ''}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="cookingTime">Cooking Time (mins) *</label>
              <input
                type="number"
                id="cookingTime"
                name="cookingTime"
                value={formData.cookingTime}
                onChange={handleInputChange}
                min="1"
                className={errors.cookingTime ? 'error' : ''}
              />
              {errors.cookingTime && <span className="error-message">{errors.cookingTime}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="difficulty">Difficulty *</label>
              <select
                id="difficulty"
                name="difficulty"
                value={formData.difficulty}
                onChange={handleInputChange}
                className={errors.difficulty ? 'error' : ''}
              >
                <option value="">Select difficulty</option>
                {difficulties.map(diff => (
                  <option key={diff} value={diff}>{diff}</option>
                ))}
              </select>
              {errors.difficulty && <span className="error-message">{errors.difficulty}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={errors.category ? 'error' : ''}
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span className="error-message">{errors.category}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="image">Image URL</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="https://example.com/image.jpg"
              disabled={selectedImageFile}
            />
          </div>

          <div className="form-group">
            <label htmlFor="imageFile">Or Upload Image</label>
            <input
              type="file"
              id="imageFile"
              accept="image/*"
              onChange={handleImageFileChange}
              disabled={formData.image.trim()}
            />
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" style={{ maxWidth: '200px', marginTop: '10px' }} />
              </div>
            )}
          </div>
        </div>

        <div className="form-section">
          <h2>Ingredients</h2>
          {errors.ingredients && <span className="error-message">{errors.ingredients}</span>}

          {formData.ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-row">
              <input
                type="text"
                placeholder="Ingredient name"
                value={ingredient.name}
                onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
              />
              <input
                type="text"
                placeholder="Quantity"
                value={ingredient.quantity}
                onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
              />
              {formData.ingredients.length > 1 && (
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeIngredient(index)}
                >
                  ❌
                </button>
              )}
            </div>
          ))}

          {formData.ingredients.length < 5 && (
            <button type="button" className="add-btn" onClick={addIngredient}>
              + Add Ingredient
            </button>
          )}
        </div>

        <div className="form-section">
          <h2>Instructions</h2>
          {errors.instructions && <span className="error-message">{errors.instructions}</span>}

          {formData.instructions.map((instruction, index) => (
            <div key={index} className="instruction-row">
              <span className="step-number">{index + 1}.</span>
              <textarea
                placeholder="Describe this step..."
                value={instruction}
                onChange={(e) => handleInstructionChange(index, e.target.value)}
                rows="2"
              />
            </div>
          ))}

          <button type="button" className="add-btn" onClick={addInstruction}>
            + Add Step
          </button>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={() => navigate('/')}>
            Cancel
          </button>
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save Recipe'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddRecipe;
