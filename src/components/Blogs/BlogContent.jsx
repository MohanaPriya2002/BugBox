import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
import DOMPurify from "dompurify";

const BlogContent = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    console.log("Current blog ID:", id);
    axios
      .get(`http://localhost:5001/api/posts/${id}`)
      .then((res) => {
        console.log("succeeded in fetching blog");

        setBlog(res.data);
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
      <div className="max-w-[720px] mx-auto px-4 text-left">
        <img
          className="w-full max-h-[600px] object-contain rounded-xl mb-6"
          src={`http://localhost:5001${blog.image}`}
          alt={blog.heading}
        />
        <h1 className="font-bold text-4xl mb-2">{blog.heading}</h1>
        <hr className="my-6 border-t-2 border-gray-200" />
        <p className="text-gray-500 text-sm mb-6">
          Published on {blog.publishedAt}
        </p>
        <div
          className="prose max-w-none text-left"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(blog.content) }}
        ></div>
      </div>
    </div>
  );
};

export default BlogContent;
