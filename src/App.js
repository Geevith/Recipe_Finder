import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import RecipeList from './pages/RecipeList';
import RecipeDetail from './pages/RecipeDetail';
import AddRecipe from './pages/AddRecipe';
import FridgeCheck from './pages/FridgeCheck';
import FilterPanel from './components/FilterPanel';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ category: '', difficulty: '' });
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  return (
    <Router>
      <div className="App">
        <Navbar
          onSearch={handleSearch}
          onFilterToggle={toggleFilters}
        />

        {showFilters && (
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onClose={() => setShowFilters(false)}
          />
        )}

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <RecipeList
                  searchTerm={searchTerm}
                  filters={filters}
                />
              }
            />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="/add-recipe" element={<AddRecipe />} />
            <Route path="/fridge-check" element={<FridgeCheck />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
