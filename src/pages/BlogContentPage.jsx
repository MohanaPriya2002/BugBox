import Hero from "../components/Header/Header.jsx";
import Navbar from "../components/Navbar/Navbar.jsx";

import Organizations from "../components/Organisations/Organizations.jsx";
import Comments from "../components/Comments/Comments.jsx";

import Faq from "../components/Faq/Faq.jsx";
import BlogContent from "../components/Blogs/BlogContent.jsx";

function BlogContentPage({blogs}) {
  console.log("Blog Content Page")
  return (
    <div className="App bg-white">
      <Navbar />
      <BlogContent blogs={blogs}/>
    </div>
  );
}

export default BlogContentPage;
