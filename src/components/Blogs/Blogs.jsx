import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import { FiHeart, FiSearch } from "react-icons/fi";
import { motion } from "framer-motion";

import blogImage1 from "../../images/blogimage1.jpg";
import blogImage2 from "../../images/blogimage2.jpg";
import blogImage3 from "../../images/blogimage3.jpg";
import blogImage4 from "../../images/blogimage4.jpg";
import blogImage5 from "../../images/blogimage5.jpg";

const Blogs = () => {
  const [likes, setLikes] = useState({});
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [query, setQuery] = useState("");

  const handleLikes = (id) => {
    if (likedPosts.has(id)) {
      setLikes((prevLikes) => ({
        ...prevLikes,
        [id]: Math.max((prevLikes[id] || 1) - 1, 0),
      }));
      setLikedPosts((prev) => {
        const updated = new Set(prev);
        updated.delete(id);
        return updated;
      });
    } else {
      setLikes((prevLikes) => ({
        ...prevLikes,
        [id]: (prevLikes[id] || 0) + 1,
      }));
      setLikedPosts((prev) => new Set(prev).add(id));
    }
  };

  const blogs = [
    {
      id: 1,
      heading: "Heading 1",
      image: blogImage1,
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tristique ligula quis justo feugiat cursus.",
      publishedAt: "2025-04-01",
    },
    {
      id: 2,
      heading: "Heading 2",
      image: blogImage2,
      content:
        "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
      publishedAt: "2025-04-02",
    },
    {
      id: 3,
      heading: "Heading 3",
      image: blogImage3,
      content:
        "Ut quis sapien eget urna posuere facilisis. Integer sed sapien sed odio interdum luctus.",
      publishedAt: "2025-04-03",
    },
    {
      id: 4,
      heading: "Heading 4",
      image: blogImage4,
      content:
        "Curabitur sit amet magna lacinia, vulputate ipsum vel, tincidunt eros. Donec a arcu in leo hendrerit fringilla.",
      publishedAt: "2025-04-04",
    },
    {
      id: 5,
      heading: "Heading 5",
      image: blogImage5,
      content:
        "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
      publishedAt: "2025-04-05",
    },
  ];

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
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all"
              >
                <Link to={`/blog/${blog.id}`}>
                  <img
                    className="h-56 w-full object-cover"
                    src={blog.image}
                    alt={blog.heading}
                  />
                  <div className="flex justify-between items-center pt-4 px-5 text-[#F15A29] text-sm">
                    <div className="flex items-center">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleLikes(blog.id);
                        }}
                        className="hover:scale-110 transition"
                      >
                        <FiHeart
                          className={`text-xl ${
                            likedPosts.has(blog.id)
                              ? "text-red-500"
                              : "text-black"
                          }`}
                        />
                      </button>
                      <span className="ml-2 text-black font-medium">
                        {likes[blog.id] || 0}
                      </span>
                    </div>
                    <div>{blog.publishedAt}</div>
                  </div>
                  <div className="pt-1 px-6 pb-6">
                    <h3 className="font-bold text-xl my-2">{blog.heading}</h3>
                    <p className="text-gray-600 text-base line-clamp-2">
                      {blog.content}
                    </p>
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
