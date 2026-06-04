import React, { useState } from "react";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    dob: "",
    gender: "",
    password: "",
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some((u) => u.email === form.email)) {
      setMsg("⚠️ Email already registered");
      return;
    }

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));

    setMsg("✅ Registered successfully!");
    setForm({ name: "", email: "", dob: "", gender: "", password: "" });
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ffcc33, #ffb347)",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.95)",
          padding: "2.5rem 2rem",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          width: "370px",
          textAlign: "center",
          backdropFilter: "blur(10px)",
        }}
      >
        <h2 style={{ marginBottom: "1.5rem", color: "#333" }}>Create Account ✨</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              ...buttonStyle,
              background: "#ffcc33",
              color: "#333",
              marginTop: "10px",
            }}
          >
            Register
          </button>
        </form>

        {msg && (
          <p
            style={{
              marginTop: "1rem",
              color: msg.includes("⚠️") ? "red" : "green",
              fontWeight: "500",
            }}
          >
            {msg}
          </p>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px 15px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "15px",
  outline: "none",
  transition: "0.3s",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "10px",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "0.3s ease",
};

export default Register;
