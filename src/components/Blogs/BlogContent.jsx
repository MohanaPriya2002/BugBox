import React from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import blogImage1 from "../../images/blogimage1.jpg";
import blogImage2 from "../../images/blogimage2.jpg";
import blogImage3 from "../../images/blogimage3.jpg";
import blogImage4 from "../../images/blogimage4.jpg";
import blogImage5 from "../../images/blogimage5.jpg";

const BlogContent = () => {
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const blogs = [
    {
      id: 1,
      heading: "Heading 1",
      image: blogImage1,
      publishedDate: "2024-12-01",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tristique ligula quis justo feugiat cursus.",
    },
    {
      id: 2,
      heading: "Heading 2",
      image: blogImage2,
      publishedDate: "2025-01-10",
      content:
        "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
    },
    {
      id: 3,
      heading: "Heading 3",
      image: blogImage3,
      publishedDate: "2025-02-18",
      content:
        "Ut quis sapien eget urna posuere facilisis. Integer sed sapien sed odio interdum luctus.",
    },
    {
      id: 4,
      heading: "Heading 4",
      image: blogImage4,
      publishedDate: "2025-03-05",
      content:
        "Curabitur sit amet magna lacinia, vulputate ipsum vel, tincidunt eros. Donec a arcu in leo hendrerit fringilla.",
    },
    {
      id: 5,
      heading: "Heading 5",
      image: blogImage5,
      publishedDate: "2025-04-01",
      content:
        "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
    },
  ];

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
