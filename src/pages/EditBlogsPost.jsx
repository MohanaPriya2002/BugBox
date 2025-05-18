import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const EditBlogPost = ({ blog, onCancel, onSaved }) => {
  const [formData, setFormData] = useState({
    heading: "",
    content: "",
    image: null,
  });

  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (blog) {
      setFormData({
        heading: blog.heading || "",
        content: blog.content || "",
        image: blog.image || null,
      });
      setPreviewImage(`http://localhost:5001${blog.image}`);
    }
  }, [blog]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }));
      setPreviewImage(URL.createObjectURL(files[0]));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleContentChange = (value) => {
    setFormData((prev) => ({ ...prev, content: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("heading", formData.heading);
    data.append("content", formData.content);
    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      await axios.put(`http://localhost:5001/api/posts/${blog.id}`, data);
      onSaved();
    } catch (error) {
      console.error("Failed to update post:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow mt-6 space-y-6"
    >
      <h2 className="text-2xl font-semibold mb-4">Edit Blog Post</h2>

      <div>
        <label className="block font-medium mb-1">Title</label>
        <input
          type="text"
          name="heading"
          value={formData.heading}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Content</label>
        <ReactQuill
          value={formData.content}
          onChange={handleContentChange}
          className="bg-white"
          theme="snow"
        />
      </div>

      {previewImage && (
        <img
          src={previewImage}
          alt="Current uploaded"
          className="w-40 h-24 object-cover mb-4 rounded"
        />
      )}

      <div>
        <label className="block font-medium mb-1">
          Update Image (Optional)
        </label>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="w-full"
        />
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save & Update
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditBlogPost;
