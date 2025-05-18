import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 

const LoginForm = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();
  const { login } = useAuth(); 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5001/auth/login", form);
      login(res.data.token); 
      alert("Login successful");
      navigate("/admin-dashboard");
    } catch (err) {
      if (err.response) {
        console.error("Response error:", err.response.data);
        alert(`Login failed: ${err.response.data}`);
      } else if (err.request) {
        console.error("Request error:", err.request);
        alert("Login failed: No response from server.");
      } else {
        console.error("Unknown error:", err.message);
        alert("Login failed: An unknown error occurred.");
      }
    }
  };

  return (
    <form onSubmit={handleLogin} className="max-w-md mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <input
        type="text"
        name="username"
        value={form.username}
        onChange={handleChange}
        placeholder="Username"
        className="block w-full p-2 mb-4 border"
      />
      <input
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="Password"
        className="block w-full p-2 mb-4 border"
      />
      <button
        type="submit"
        className="bg-[#f15a29] text-white px-4 py-2 rounded"
      >
        Login
      </button>
    </form>
  );
};

export default LoginForm;
