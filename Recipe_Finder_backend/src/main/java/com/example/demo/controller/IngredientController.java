package com.example.demo.controller;

import com.example.demo.entity.Ingredient;
import com.example.demo.repository.IngredientRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ingredients")
public class IngredientController {

    private final IngredientRepository repository;

    public IngredientController(IngredientRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public Ingredient createIngredient(@RequestBody Ingredient ingredient) {
        return repository.save(ingredient);
    }

    @GetMapping
    public List<Ingredient> getAllIngredients() {
        return repository.findAll();
    }

    @GetMapping("/{name}")
    public Ingredient getByName(@PathVariable String name) {
        return repository.findByName(name);
    }
}
