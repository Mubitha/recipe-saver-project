import React from "react";
import { Link, useParams } from "react-router-dom";
import "./SubCategory.css";

const subRecipes = {
  cakes: [
    { name: "Chocolate Cake", image: "/uploads/cakes/Chocolate_cake.jpg" },
    { name: "Black Forest Cake", image: "/uploads/cakes/Blackforest_cake.JPG" },
    { name: "Red Velvet Cake", image: "/uploads/cakes/Redvelvet_cake.jpeg" },
    { name: "Vanilla Cake", image: "/uploads/cakes/Vanilla_cake.jpeg" },
    { name: "Butterscotch Cake", image: "/uploads/cakes/Butterscotch_cake.jpg" },
  ],
  puddings: [
    { name: "Bread Pudding", image: "/uploads/pudding/bread_pudding.jpeg" },
    { name: "Caramel Custard", image: "/uploads/pudding/caramel_custard.jpg" },
    { name: "Tapioca Pudding", image: "/uploads/pudding/Tapioca_Pudding.jpg" },
    { name: "Mango Pudding", image: "/uploads/pudding/mango_pudding.jpg" },
    { name: "Chocolate Pudding", image: "/uploads/pudding/chocolate_pudding.jpeg" },
  ],
  sweets: [
    { name: "Halwa", image: "/uploads/sweets/halwa.jpg" },
    { name: "Gulab Jamun", image: "/uploads/sweets/gulab_jamun.jpg" },
    { name: "Rasagulla", image: "/uploads/sweets/rasagulla.jpg" },
    { name: "Laddu", image: "/uploads/sweets/laddu.jpeg" },
    { name: "Peda", image: "/uploads/sweets/peda.jpeg" },
  ],
  snacks: [
    { name: "Samosa", image: "/uploads/snacks/samosa.jpeg" },
    { name: "Paneer Pakora", image: "/uploads/snacks/paneer_pakora.jpg" },
    { name: "Nacho Cheese", image: "/uploads/snacks/Nacho_Cheese.jpg" },
    { name: "Pani Puri", image: "/uploads/snacks/pani_puri.jpg" },
    { name: "Spring Rolls", image: "/uploads/snacks/spring_rolls.jpeg" },
  ],
  desserts: [
    { name: "Brownie", image: "/uploads/desserts/brownie.jpg" },
    { name: "Mousse", image: "/uploads/desserts/mousse.jpeg" },
    { name: "Tiramisu", image: "/uploads/desserts/tiramisu.jpeg" },
    { name: "Custard Fruits", image: "/uploads/desserts/custard_fruits.jpg" },
    { name: "Ice Cream Sundae", image: "/uploads/desserts/icecream_sundae.jpg" },
  ],
};

// 🍰 Category title and emoji map
const categoryTitles = {
  cakes: "🍰 Cakes Recipes",
  puddings: "🍮 Puddings Recipes",
  sweets: "🍬 Sweets Recipes",
  snacks: "🍪 Snacks Recipes",
  desserts: "🍨 Desserts Recipes",
};

function SubCategory() {
  const { category } = useParams();
  const lowerCategory = category.toLowerCase();
  const items = subRecipes[lowerCategory] || [];
  const title = categoryTitles[lowerCategory] || "🍴 Recipes";

  return (
    <div className="subcategory-container">
      <h2>{title}</h2>

      <div className="subcategory-grid">
        {items.length > 0 ? (
          items.map((item) => (
            <div key={item.name} className="subcategory-card">
              <img src={item.image} alt={item.name} />
              <Link
                to={`/browse/${lowerCategory}/${item.name
                  .toLowerCase()
                  .replace(/ /g, "-")}`}
                className="recipe-link"
              >
                {item.name}
              </Link>
            </div>
          ))
        ) : (
          <p>No recipes available in this category.</p>
        )}
      </div>
    </div>
  );
}

export default SubCategory;
