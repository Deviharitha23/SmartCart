// src/components/Signup.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers, setUsers, setCurrentUser, findUserByMobile, isValidMobile } from "../utils/auth";

export default function Signup() {
  const [form, setForm] = useState({ mobile: "", username: "", email: "", password: "", confirm: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.id.replace("signup", "").toLowerCase()]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { mobile, username, email, password, confirm } = form;

    if (!isValidMobile(mobile)) return alert("Invalid mobile number.");
    if (!username || !email || !password || !confirm) return alert("Please fill all fields.");
    if (password.length < 6) return alert("Password too short.");
    if (password !== confirm) return alert("Passwords do not match.");
    if (findUserByMobile(mobile)) return alert("User already exists.");

    const users = getUsers();
    users.push({ mobile, username, email, password });
    setUsers(users);
    setCurrentUser({ mobile, username, email });

    alert(`Account created for ${username}!`);
    navigate("/cart");
  };

  return (
    <div className="container">
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <h1>Sign Up</h1>
          <div className="form-group">
            <label>Mobile Number</label>
            <input id="signupMobile" value={form.mobile} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Username</label>
            <input id="signupUsername" value={form.username} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input id="signupEmail" type="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input id="signupPassword" type="password" value={form.password} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input id="signupConfirm" type="password" value={form.confirm} onChange={handleChange} required />
          </div>
          <button type="submit">Create Account</button>
          <div className="toggle-form">
            Already have an account? <a onClick={() => navigate("/login")}>Login</a>
          </div>
        </form>
      </div>
    </div>
  );
}
