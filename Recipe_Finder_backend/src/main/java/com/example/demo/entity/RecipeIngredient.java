package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
public class RecipeIngredient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String quantity;

    @ManyToOne
    @JoinColumn(name = "recipe_id")
    @JsonBackReference
    private Recipe recipe;

    @ManyToOne
    private Ingredient ingredient;

    // GETTERS & SETTERS
    public Long getId() { return id; }
    public String getQuantity() { return quantity; }
    public Recipe getRecipe() { return recipe; }
    public Ingredient getIngredient() { return ingredient; }

    public void setId(Long id) { this.id = id; }
    public void setQuantity(String quantity) { this.quantity = quantity; }
    public void setRecipe(Recipe recipe) { this.recipe = recipe; }
    public void setIngredient(Ingredient ingredient) { this.ingredient = ingredient; }
}
