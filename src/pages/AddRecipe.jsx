import { useState } from "react";
import API from "../api/axiosConfig.jsx";

export default function AddRecipe() {
  const [form, setForm] = useState({
    name: "",
    category_id: "",
    image: "",
    ingredients: "",
    steps: "",
    famous: "",
    famousState: "",
    history: "",
  });
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/recipes/add", {
        ...form,
        ingredients: form.ingredients.split(","),
        steps: form.steps.split("."),
      });
      setMsg("Recipe added successfully!");
      setForm({});
    } catch {
      setMsg("Failed to add recipe");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-pink-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-md w-[500px]">
        <h2 className="text-2xl font-semibold text-pink-700 mb-4 text-center">Add New Recipe</h2>
        {["name", "category_id", "image", "ingredients", "steps", "famous", "famousState", "history"].map((f) => (
          <input
            key={f}
            placeholder={f.replace("_", " ")}
            className="border p-2 w-full mb-3 rounded"
            onChange={(e) => setForm({ ...form, [f]: e.target.value })}
          />
        ))}
        <button className="bg-pink-600 text-white py-2 w-full rounded hover:bg-pink-700">
          Add Recipe
        </button>
        {msg && <p className="text-center mt-3 text-green-600">{msg}</p>}
      </form>
    </div>
  );
}
