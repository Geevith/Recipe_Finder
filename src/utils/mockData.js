const recipes = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, pancetta, and black pepper.",
    imageUrl: "https://images.unsplash.com/photo-1551892376-e0e8c6b6b4c4?w=500",
    cookingTime: 25,
    difficulty: "Medium",
    category: "Dinner",
    rating: 4.5,
    ingredients: [
      { name: "Spaghetti", quantity: "200g" },
      { name: "Pancetta", quantity: "100g" },
      { name: "Eggs", quantity: "2" },
      { name: "Parmesan cheese", quantity: "50g" },
      { name: "Black pepper", quantity: "to taste" }
    ],
    instructions: [
      "Cook spaghetti in salted boiling water until al dente.",
      "Fry pancetta until crispy.",
      "Whisk eggs with grated Parmesan.",
      "Combine hot pasta with pancetta, then add egg mixture off heat.",
      "Season with black pepper and serve immediately."
    ],
    tags: ["Italian", "Pasta", "Quick"],
    nutrition: { calories: 450, protein: 18, carbs: 60 }
  },
  {
    id: 2,
    title: "Chicken Curry",
    description: "A flavorful Indian chicken curry with coconut milk and spices.",
    imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500",
    cookingTime: 45,
    difficulty: "Medium",
    category: "Dinner",
    rating: 4.8,
    ingredients: [
      { name: "Chicken breast", quantity: "500g" },
      { name: "Onion", quantity: "1" },
      { name: "Garlic", quantity: "3 cloves" },
      { name: "Ginger", quantity: "1 inch" },
      { name: "Coconut milk", quantity: "400ml" },
      { name: "Curry powder", quantity: "2 tbsp" },
      { name: "Tomato", quantity: "2" }
    ],
    instructions: [
      "Marinate chicken with curry powder.",
      "Sauté onions, garlic, and ginger.",
      "Add tomatoes and cook until soft.",
      "Add marinated chicken and cook until browned.",
      "Pour in coconut milk and simmer for 20 minutes.",
      "Serve with rice or naan."
    ],
    tags: ["Indian", "Spicy", "Comfort Food"],
    nutrition: { calories: 380, protein: 35, carbs: 15 }
  },
  {
    id: 3,
    title: "Avocado Toast",
    description: "Simple and delicious breakfast with mashed avocado on toasted bread.",
    imageUrl: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=500",
    cookingTime: 10,
    difficulty: "Easy",
    category: "Breakfast",
    rating: 4.2,
    ingredients: [
      { name: "Bread", quantity: "2 slices" },
      { name: "Avocado", quantity: "1" },
      { name: "Lemon", quantity: "1/2" },
      { name: "Salt", quantity: "to taste" },
      { name: "Pepper", quantity: "to taste" }
    ],
    instructions: [
      "Toast the bread slices.",
      "Mash avocado with lemon juice, salt, and pepper.",
      "Spread on toast.",
      "Add optional toppings like cherry tomatoes or eggs."
    ],
    tags: ["Vegan", "Quick", "Healthy"],
    nutrition: { calories: 220, protein: 5, carbs: 25 }
  },
  {
    id: 4,
    title: "Chocolate Chip Cookies",
    description: "Classic homemade chocolate chip cookies that are soft and chewy.",
    imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500",
    cookingTime: 30,
    difficulty: "Easy",
    category: "Dessert",
    rating: 4.7,
    ingredients: [
      { name: "Butter", quantity: "100g" },
      { name: "Brown sugar", quantity: "100g" },
      { name: "White sugar", quantity: "50g" },
      { name: "Egg", quantity: "1" },
      { name: "Vanilla extract", quantity: "1 tsp" },
      { name: "Flour", quantity: "200g" },
      { name: "Baking soda", quantity: "1 tsp" },
      { name: "Chocolate chips", quantity: "150g" }
    ],
    instructions: [
      "Cream butter and sugars together.",
      "Beat in egg and vanilla.",
      "Mix in dry ingredients.",
      "Fold in chocolate chips.",
      "Scoop onto baking sheet and bake at 180°C for 10-12 minutes."
    ],
    tags: ["Sweet", "Baking", "Comfort Food"],
    nutrition: { calories: 180, protein: 2, carbs: 25 }
  },
  {
    id: 5,
    title: "Greek Salad",
    description: "Fresh and healthy Greek salad with feta cheese and olives.",
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500",
    cookingTime: 15,
    difficulty: "Easy",
    category: "Lunch",
    rating: 4.3,
    ingredients: [
      { name: "Cucumber", quantity: "1" },
      { name: "Tomato", quantity: "2" },
      { name: "Red onion", quantity: "1/2" },
      { name: "Feta cheese", quantity: "100g" },
      { name: "Kalamata olives", quantity: "50g" },
      { name: "Olive oil", quantity: "3 tbsp" },
      { name: "Oregano", quantity: "1 tsp" }
    ],
    instructions: [
      "Chop vegetables into bite-sized pieces.",
      "Crumble feta cheese.",
      "Combine all ingredients in a bowl.",
      "Drizzle with olive oil and sprinkle oregano.",
      "Toss gently and serve."
    ],
    tags: ["Mediterranean", "Healthy", "Vegan option"],
    nutrition: { calories: 250, protein: 8, carbs: 12 }
  }
];

export default recipes;
