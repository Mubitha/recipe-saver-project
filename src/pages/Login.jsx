import React, { useState } from "react";
import "./Login.css";

function Login({ setUser }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.username === "" || form.password === "") {
      setMsg("⚠️ Please fill in all fields.");
      return;
    }

    // Mock login success
    setUser({ name: form.username, email: `${form.username}@mail.com` });
    setMsg("✅ Login successful!");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          <button type="submit">Login</button>
        </form>
        {msg && <p className="message">{msg}</p>}
      </div>
    </div>
  );
}

export default Login;
