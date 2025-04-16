import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

const BlogContent = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    axios
      .get("http://localhost:5001/api/posts")
      .then((res) => {
        const found = res.data.find((post) => post.id === Number(id));
        if (found) {
          setBlog(found);
        } else {
          setError(true);
        }
        console.log("found");
      })
      .catch((err) => {
        console.log("Failed to fetch blog:", err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading...</div>;
  }

  if (error || !blog) {
    return (
      <div className="text-center py-20 text-red-500 text-xl">
        Blog not found
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen pt-20 pb-10 bg-[#f9f9f9] flex justify-center">
      <div className="max-w-[720px] mx-auto px-4 text-center">
        <img
          className="h-64 w-full object-cover rounded-xl mb-6"
          srcr={blog.img}
          alt={blog.heading}
        />
        <h1 className="font-bold text-3xl mb-2">{blog.heading}</h1>
        <p className="text-gray-500 text-sm mb-6">
          Published on {blog.publishedDate}
        </p>
        <p className="text-lg leading-relaxed text-gray-800">{blog.content}</p>
      </div>
    </div>
  );
};

export default BlogContent;
