import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const NewPostForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    heading: "",
    image: "",
    content: "",
    publishedAt: new Date().toISOString().split("T")[0],
    likes: 0,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handelImgChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.content.trim()) {
      alert("Content field is required");
      return;
    }
    const postData = new FormData();
    postData.append("heading", formData.heading);
    postData.append("image", formData.image);
    postData.append("content", formData.content);
    postData.append("publishedAt", formData.publishedAt);
    postData.append("likes", formData.likes);

    try {
      await axios.post("http://localhost:5001/api/posts", postData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Post saved!");
      navigate("/blogs");
    } catch (err) {
      console.log("Error saving post:", err);
      alert("Error saving post");
    }
  };

  const handleCancel = (e) => {
    e.preventDefault();
    console.log("Canceling form submission");
    window.history.pushState({}, "", "/admin-dashboard");
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] pt-20 px-4 flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 w-full max-w-xl"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">
          Create New Blog Post
        </h1>

        <label className="block mb-2 text-gray-700 font-semibold">Title</label>
        <input
          name="heading"
          type="text"
          value={formData.heading}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded mb-4"
          required
        />

        <label className="block mb-2 text-gray-700 font-semibold">
          Upload the image
        </label>
        <input
          name="image"
          type="file"
          accept="image/*"
          onChange={handelImgChange}
          className="w-full p-2 border border-gray-300 rounded mb-4"
        />

        <label className="block mb-2 text-gray-700 font-semibold">
          Content
        </label>

        <ReactQuill
          style={{ height: "300px" }}
          value={formData.content}
          onChange={(value) => setFormData({ ...formData, content: value })}
        ></ReactQuill>

        <label className="block mb-2 mt-14 text-gray-700 font-semibold">
          Publish Date
        </label>
        <input
          name="publishedAt"
          type="date"
          value={formData.publishedAt}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded mb-4"
        />

        <button
          type="submit"
          className="w-full bg-[#f15a29] text-white py-2 px-4 rounded hover:bg-[#e14b1f]"
        >
          Submit Post
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="w-full bg-gray-400 text-white py-2 px-4 rounded hover:bg-gray-600 mt-2"
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default NewPostForm;
