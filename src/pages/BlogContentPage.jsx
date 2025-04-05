import Navbar from "../components/Navbar/Navbar.jsx";
import { motion } from "framer-motion";

import BlogContent from "../components/Blogs/BlogContent.jsx";

function BlogContentPage({ blogs }) {
  console.log("Blog Content Page");
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="App bg-white"
    >
      <Navbar />
      <BlogContent blogs={blogs} />
    </motion.div>
  );
}

export default BlogContentPage;
