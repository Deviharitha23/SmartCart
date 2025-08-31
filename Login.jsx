// src/components/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { findUserByMobile, isValidMobile, setCurrentUser } from "../utils/auth";

export default function Login() {
  const [form, setForm] = useState({ mobile: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.id.replace("login", "").toLowerCase()]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { mobile, password } = form;

    if (!isValidMobile(mobile)) return alert("Invalid mobile number.");
    if (!password) return alert("Enter password.");

    const user = findUserByMobile(mobile);
    if (!user) return alert("No account found. Please signup.");
    if (user.password !== password) return alert("Incorrect password.");

    setCurrentUser({ mobile: user.mobile, username: user.username, email: user.email });
    alert(`Welcome back, ${user.username}!`);
    navigate("/cart");
  };

  return (
    <div className="container">
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <h1>Login</h1>
          <div className="form-group">
            <label>Mobile Number</label>
            <input id="loginMobile" value={form.mobile} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input id="loginPassword" type="password" value={form.password} onChange={handleChange} required />
          </div>
          <button type="submit">Login</button>
          <div className="toggle-form">
            Don’t have an account? <a onClick={() => navigate("/signup")}>Sign Up</a>
          </div>
        </form>
      </div>
    </div>
  );
}
