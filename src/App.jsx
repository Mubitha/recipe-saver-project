import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Browse from "./pages/Browse";
import SubCategory from "./pages/SubCategory"; // <-- new page
import RecipeDetail from "./pages/RecipeDetail"


import Contact from "./pages/Contact";

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/browse" element={<Browse />} />
         <Route path="/browse/:category" element={<SubCategory />} /> {/* 👈 new */}
         <Route path="/browse/:category/:recipe" element={<RecipeDetail />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
