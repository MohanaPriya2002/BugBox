import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import { FiHeart, FiSearch } from "react-icons/fi";
import { motion, spring } from "framer-motion";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:5001");

const Blogs = () => {
  const [likes, setLikes] = useState({});
  const [likedLocal, setLikedLocal] = useState(() => {
    const stored = localStorage.getItem("likedPosts");
    return stored ? JSON.parse(stored) : [];
  });
  const [blogs, setBlogs] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/posts")
      .then((res) => {
        setBlogs(res.data);
        const initialLikes = {};
        res.data.forEach((blog) => {
          initialLikes[blog.id] = blog.likes || 0;
        });
        setLikes(initialLikes);
      })

      .catch((err) => console.log("Error loading blogs:", err));
  }, []);

  useEffect(() => {
    socket.on("post-liked", ({ postId, likes: updatedLikes }) => {
      setLikes((prevLikes) => ({
        ...prevLikes,
        [postId]: updatedLikes,
      }));
    });

    return () => {
      socket.off("post-liked");
    };
  }, []);

  const handleLikes = (id) => {
    if (likedLocal.includes(id)) return;

    const updatedList = [...likedLocal, id];

    setLikedLocal(updatedList);
    localStorage.setItem("likedPosts", JSON.stringify(updatedList));

    socket.emit("like-post", { postId: id });
  };

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.heading.toLowerCase().includes(query.toLowerCase()) ||
      blog.content.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="w-full bg-[#f9f9f9] py-[50px] min-h-screen">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex justify-center items-center mb-10 px-4">
            <div className="relative w-full md:w-1/2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search blogs..."
                className="w-full p-3 pl-10 rounded-md border border-gray-300 focus:border-[#f15a29] focus:ring-2 focus:ring-[#f15a29] outline-none shadow-sm"
              />
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#f15a29] text-2xl" />
            </div>
          </div>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 gap-8 px-4 text-black">
            {filteredBlogs.map((blog) => (
              <motion.div
                key={blog.id}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all"
              >
                <Link to={`/blog/${blog.id}`}>
                  <img
                    className="h-56 w-full object-cover"
                    src={`http://localhost:5001${blog.image}`}
                    alt={blog.heading}
                  />
                  <div className="flex justify-between items-center pt-4 px-5 text-[#F15A29] text-sm">
                    <div className="flex items-center">
                      <motion.button
                        whileTap={{ scale: 1.3 }}
                        transition={{ type: "spring" }}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleLikes(blog.id);
                        }}
                        className="hover:scale-110 transition"
                      >
                        <FiHeart
                          className={`text-xl ${
                            likedLocal.includes(blog.id)
                              ? "text-red-500"
                              : "text-gray-400"
                          }`}
                        />
                      </motion.button>
                      <span className="ml-2 text-black font-medium">
                        {likes[blog.id] || 0}
                      </span>
                    </div>
                    <div>{blog.publishedAt}</div>
                  </div>
                  <div className="pt-1 px-6 pb-6">
                    <h3 className="font-bold text-xl my-2">{blog.heading}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Blogs;
