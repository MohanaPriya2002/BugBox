import Navbar from "../components/Navbar/Navbar.jsx";

import BlogContent from "../components/Blogs/BlogContent.jsx";

function BlogContentPage({ blogs }) {
  console.log("Blog Content Page");
  return (
    <div className="App bg-white">
      <Navbar />
      <BlogContent blogs={blogs} />
    </div>
  );
}

export default BlogContentPage;
