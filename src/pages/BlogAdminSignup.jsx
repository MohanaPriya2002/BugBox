import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignupForm = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/auth/signup", form);
      alert("Signup successful. You can now log in.");
      navigate("/admin-login");
    } catch (err) {
      alert("Signup failed");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSignup} className="max-w-md mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
      <input
        type="text"
        name="username"
        value={form.username}
        onChange={handleChange}
        placeholder="Username"
        className="block w-full p-2 mb-4 border"
        required
      />
      <input
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="Password"
        className="block w-full p-2 mb-4 border"
        required
      />
      <div className="flex justify-between">
        <button
          type="submit"
          className="bg-[#f15a29] text-white px-4 py-2 rounded"
        >
          Sign Up
        </button>
        <button
          type="button"
          onClick={() => navigate("/admin-login")}
          className="bg-[#f15a29] text-white px-4 py-2 rounded"
        >
          Already have an account
        </button>
      </div>
    </form>
  );
};

export default SignupForm;
