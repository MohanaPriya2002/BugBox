import React from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import blogs from "../../data/blogs";

const BlogContent = () => {
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const blog = blogs.find((blog) => blog.id === Number(id));

  if (!blog) {
    return (
      <div className="text-center py-20 text-red-500 text-xl">
        Blog not found.
      </div>
    );
  }

  return (
    <div className="w-full h-screen pt-20 pb-10 bg-[#f9f9f9] flex justify-center">
      <div className="max-w-[720px] mx-auto px-4 text-center">
        <img
          className="h-64 w-full object-cover rounded-xl mb-6"
          src={blog.image}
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
