import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axiosConfig.jsx";

export default function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      const res = await API.get(`/recipes/${id}`);
      setRecipe(res.data);
    };
    fetchRecipe();
  }, [id]);

  if (!recipe) return <p className="text-center mt-6 text-gray-500">Loading recipe...</p>;

  return (
    <div className="p-6 bg-pink-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
        <img src={recipe.image} alt={recipe.name} className="w-full h-80 object-cover" />
        <div className="p-6">
          <h1 className="text-3xl font-bold text-pink-700 mb-2">{recipe.name}</h1>
          <p className="text-gray-500 mb-4">{recipe.category}</p>

          <h3 className="text-lg font-semibold text-pink-700">Ingredients:</h3>
          <ul className="list-disc list-inside mb-4">
            {recipe.ingredients?.map((i, idx) => <li key={idx}>{i}</li>)}
          </ul>

          <h3 className="text-lg font-semibold text-pink-700">Steps:</h3>
          <ol className="list-decimal list-inside mb-4">
            {recipe.steps?.map((s, idx) => <li key={idx}>{s}</li>)}
          </ol>

          <p className="text-gray-600 mb-2">
            <b>Famous For:</b> {recipe.famous}
          </p>
          <p className="text-gray-600">
            <b>History:</b> {recipe.history}
          </p>
        </div>
      </div>
    </div>
  );
}
