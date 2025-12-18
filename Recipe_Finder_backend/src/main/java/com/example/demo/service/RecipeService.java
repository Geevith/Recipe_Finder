package com.example.demo.service;

import com.example.demo.entity.Recipe;
import com.example.demo.repository.RecipeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecipeService {

    private final RecipeRepository recipeRepository;

    public RecipeService(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;
    }

    // ================= CREATE =================
    public Recipe saveRecipe(Recipe recipe) {
        return recipeRepository.save(recipe);
    }

    // ================= READ ALL =================
    public List<Recipe> getAllRecipes() {
        return recipeRepository.findAll();
    }

    // ================= READ BY ID =================
    public Recipe getRecipeById(Long id) {
        return recipeRepository.findById(id).orElse(null);
    }

    // ================= DELETE =================
    public void deleteRecipe(Long id) {
        recipeRepository.deleteById(id);
    }

    // ================= SEARCH + FILTER =================
    public List<Recipe> searchRecipes(String query, String difficulty, String category) {

        // If nothing is provided → return all
        if (query == null && difficulty == null && category == null) {
            return recipeRepository.findAll();
        }

        // Search by title only
        if (query != null && difficulty == null && category == null) {
            return recipeRepository.findByTitleContainingIgnoreCase(query);
        }

        // Search by title + difficulty + category
        return recipeRepository.searchRecipes(
                query == null ? "" : query,
                difficulty,
                category
        );
    }

    // ================= FRIDGE CHECK =================
    public List<Recipe> findRecipesByIngredients(List<String> ingredients) {

        if (ingredients == null || ingredients.isEmpty()) {
            return List.of();
        }

        return recipeRepository.findRecipesByIngredients(
                ingredients.stream()
                        .map(String::toLowerCase)
                        .toList(),
                ingredients.size()
        );
    }
}
