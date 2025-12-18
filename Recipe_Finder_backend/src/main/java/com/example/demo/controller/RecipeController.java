package com.example.demo.controller;

import com.example.demo.entity.Category;
import com.example.demo.entity.Ingredient;
import com.example.demo.entity.Recipe;
import com.example.demo.entity.RecipeIngredient;
import com.example.demo.repository.CategoryRepository;
import com.example.demo.repository.IngredientRepository;
import com.example.demo.service.RecipeService;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "http://localhost:3000")
public class RecipeController {

    private final RecipeService recipeService;
    private final CategoryRepository categoryRepository;
    private final IngredientRepository ingredientRepository;
    
    // Folder for images
    private final Path fileStorageLocation = Paths.get("uploads").toAbsolutePath().normalize();

    public RecipeController(RecipeService recipeService, 
                            CategoryRepository categoryRepository, 
                            IngredientRepository ingredientRepository) {
        this.recipeService = recipeService;
        this.categoryRepository = categoryRepository;
        this.ingredientRepository = ingredientRepository;
        
        try {
            Files.createDirectories(this.fileStorageLocation);
        } catch (Exception ex) {
            throw new RuntimeException("Could not create upload directory.", ex);
        }
    }

    // ... existing GET endpoints ...

    @PostMapping
    public Recipe addRecipe(@RequestBody Recipe recipe) {
        // 1. Handle Category (prevent duplicates)
        if (recipe.getCategory() != null) {
            Category existingCat = categoryRepository.findByName(recipe.getCategory().getName());
            if (existingCat != null) {
                recipe.setCategory(existingCat);
            }
        }

        // 2. Handle Ingredients (prevent duplicates & link relationships)
        if (recipe.getIngredients() != null) {
            for (RecipeIngredient ri : recipe.getIngredients()) {
                ri.setRecipe(recipe); // Link to parent
                if (ri.getIngredient() != null) {
                    Ingredient existingIng = ingredientRepository.findByName(ri.getIngredient().getName());
                    if (existingIng != null) {
                        ri.setIngredient(existingIng);
                    }
                }
            }
        }
        return recipeService.saveRecipe(recipe);
    }

    // NEW ENDPOINT: Upload Image
    @PostMapping("/images/upload")
    public ResponseEntity<String> uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            String fileName = StringUtils.cleanPath(UUID.randomUUID() + "-" + file.getOriginalFilename());
            Path targetLocation = this.fileStorageLocation.resolve(fileName);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            
            // Return the URL that the frontend will save in 'imageUrl'
            return ResponseEntity.ok("http://localhost:8080/api/recipes/images/" + fileName);
        } catch (IOException ex) {
            return ResponseEntity.badRequest().body("Upload failed");
        }
    }
}