import { useState, useEffect } from "react";
import API from "../api/axiosConfig.jsx"; // ✅ use your correct file name
import RecipesList from "./RecipeList";
import SearchBar from "./SearchBar";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await API.get("/recipes/categories");
        setCategories(res.data);
      } catch {
        setError("Failed to load categories.");
      }
    };
    fetchCategories();
  }, []);

  const handleSelect = async (category) => {
    setSelected(category);
    setLoading(true);
    try {
      const res = await API.get(`/recipes/category/${category}`);
      setRecipes(res.data);
    } catch {
      setError("Failed to load recipes.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await API.get(`/recipes/search/${query}`);
      setRecipes(res.data);
    } catch {
      setError("Search failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <SearchBar onSearch={handleSearch} />
      <h2 className="text-3xl font-bold text-center text-pink-700 mb-6">
        Recipe Categories
      </h2>

      {error && (
        <p className="text-center text-red-500 font-medium mb-4">{error}</p>
      )}

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(cat.name)}
            className={`py-2 px-5 rounded-full border-2 transition duration-300 ${
              selected === cat.name
                ? "bg-pink-600 text-white border-pink-600 shadow-md"
                : "bg-white text-pink-700 border-pink-400 hover:bg-pink-100"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center text-gray-600 text-lg font-medium">
          Loading recipes...
        </div>
      ) : (
        <RecipesList recipes={recipes} />
      )}
    </div>
  );
}
