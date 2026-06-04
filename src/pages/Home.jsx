import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <header className="hero">
        <h1>🍰 Recipe Saver</h1>
        <p>Save, browse, and explore your favorite recipes all in one place.</p>

        <div className="hero-buttons">
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/register")}>Register</button>
        </div>
      </header>

      
    </div>
  );
}

export default Home;
