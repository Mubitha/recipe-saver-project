import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Browse.css";

const categories = [
  {
    name: "Cakes",
    image: "/public/uploads/categories/cakes.jpg",
  },
  {
    name: "Puddings",
    image: "/public/uploads/categories/puddings.jpg",
  },
  {
    name: "Sweets",
    image: "/public/uploads/categories/sweets.jpg",
  },
  {
    name: "Snacks",
    image: "/public/uploads/categories/snacks.jpg",
  },
  {
    name: "Desserts",
    image: "/public/uploads/categories/desserts.jpg",
  },
];

function Browse() {
  const [search, setSearch] = useState("");

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="browse-container">
      <h2>🍰 Explore Categories</h2>

      {/* 🔍 Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 🖼️ Category Grid */}
      <div className="category-grid">
        {filteredCategories.map((cat) => (
          <div key={cat.name} className="category-card">
            <img src={cat.image} alt={cat.name} className="category-img" />
            <Link to={`/browse/${cat.name.toLowerCase()}`} className="cat-link">
              {cat.name}
            </Link>
          </div>
        ))}
        {filteredCategories.length === 0 && (
          <p className="no-results">No categories found.</p>
        )}
      </div>
    </div>
  );
}

export default Browse;
