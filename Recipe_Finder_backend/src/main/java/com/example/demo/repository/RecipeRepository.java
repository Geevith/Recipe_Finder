package com.example.demo.repository;

import com.example.demo.entity.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface RecipeRepository extends JpaRepository<Recipe, Long> {

    // 🔍 Simple search
    List<Recipe> findByTitleContainingIgnoreCase(String title);

    // 🔍 Search with filters
    @Query("""
        SELECT r FROM Recipe r
        WHERE (:query IS NULL OR LOWER(r.title) LIKE LOWER(CONCAT('%', :query, '%')))
        AND (:difficulty IS NULL OR r.difficulty = :difficulty)
        AND (:category IS NULL OR r.category.name = :category)
    """)
    List<Recipe> searchRecipes(
            @Param("query") String query,
            @Param("difficulty") String difficulty,
            @Param("category") String category
    );

    // 🧊 Fridge check
    @Query("""
        SELECT r FROM Recipe r
        JOIN r.ingredients ri
        JOIN ri.ingredient i
        WHERE LOWER(i.name) IN :ingredients
        GROUP BY r
        HAVING COUNT(DISTINCT i.name) = :count
    """)
    List<Recipe> findRecipesByIngredients(
            @Param("ingredients") List<String> ingredients,
            @Param("count") long count
    );
}
