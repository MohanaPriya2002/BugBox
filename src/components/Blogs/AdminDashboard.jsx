import React, { useEffect, useState } from "react";
import axios from "axios";
import NewPostForm from "../../pages/PostForm";
import EditBlogPost from "../../pages/EditBlogsPost";
import { FiEdit, FiTrash2, FiPlus, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

const AdminDashboard = () => {

  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [editingBlog, setEditingBlog] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const { logout } = useAuth();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/posts");
      setBlogs(res.data);
    } catch (err) {
      console.error("Failed to fetch blogs", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await axios.delete(`http://localhost:5001/api/posts/${id}`);
        fetchBlogs();
      } catch (err) {
        console.error("Delete failed:", err);
      }
    }
  };

  const handleSave = () => {
    setShowForm(false);
    setEditingBlog(null);
    setIsEditing(false);
    fetchBlogs();
  };
  const handleLogout = () => {
    logout(); // Clear auth context + localStorage
    navigate("/admin-login"); // Redirect to login
  };

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <div className="flex justify-between items-center mb-6">
  <h1 className="text-3xl font-bold">Admin Dashboard</h1>
  <div className="flex gap-4">
    <button
      onClick={() => {
        setEditingBlog(null);
        setIsEditing(false);
        setShowForm(true);
      }}
      className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded flex items-center gap-2"
    >
      <FiPlus /> Add New Post
    </button>
    <button
      onClick={handleLogout}
      className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded flex items-center gap-2"
    >
      <FiLogOut /> Logout
    </button>
  </div>
</div>

      {showForm &&
        (isEditing ? (
          <EditBlogPost
            blog={editingBlog}
            onSaved={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditingBlog(null);
              setIsEditing(false);
            }}
          />
        ) : (
          <NewPostForm
            onSaved={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditingBlog(null);
              setIsEditing(false);
            }}
          />
        ))}

      <div className="overflow-x-auto mt-6">
        <table className="min-w-full bg-white border rounded-lg shadow">
          <thead className="bg-gray-100 text-left text-sm font-semibold">
            <tr>
              <th className="p-4 border-b">Image</th>
              <th className="p-4 border-b">Title</th>
              <th className="p-4 border-b">Published</th>
              <th className="p-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog.id} className="hover:bg-gray-50 text-sm ">
                <td className="p-4 border-b">
                  <img
                    src={`http://localhost:5001${blog.image}`}
                    alt={blog.heading}
                    className="h-16 w-24 object-cover rounded"
                  />
                </td>
                <motion.td
                  className="p-4 border-b font-medium cursor-pointer"
                  onClick={() => navigate(`/blog/${blog.id}`)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  whileHover={{ scale: 1.01 }}
                >
                  {blog.heading}
                </motion.td>

                <td className="p-4 border-b text-gray-600">
                  {blog.publishedAt}
                </td>
                <td className="p-4 border-b">
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setEditingBlog(blog);
                        setIsEditing(true);
                        setShowForm(true);
                      }}
                      className="text-orange-600 hover:text-orange-800 flex items-center gap-1"
                    >
                      <FiEdit /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(blog.id)}
                      className="text-orange-600 hover:text-orange-800 flex items-center gap-1"
                    >
                      <FiTrash2 /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {blogs.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center text-gray-500">
                  No blog posts available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
