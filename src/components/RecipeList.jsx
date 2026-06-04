export default function RecipesList({ recipes }) {
  if (!recipes || recipes.length === 0) {
    return (
      <p className="text-center text-gray-500 text-lg mt-10">
        No recipes found. Try another category or search term.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {recipes.map((recipe, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg hover:scale-105 transform transition duration-300"
        >
          <img
            src={recipe.image || "/default-recipe.jpg"}
            alt={recipe.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold text-pink-700 mb-2">
              {recipe.name}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-3 mb-3">
              {recipe.description || "No description available."}
            </p>
            <button
              onClick={() => alert(`View details of ${recipe.name}`)}
              className="w-full bg-pink-600 text-white py-2 rounded-full hover:bg-pink-700 transition"
            >
              View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
