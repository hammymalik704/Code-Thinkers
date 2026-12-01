import { useState } from "react";
import BlogHero from "../pages/blogs/bloghero";
import BlogPosts from "../pages/blogs/blogposts";
import BlogNewsletter from "../pages/blogs/blognewsletter";

const Blog = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (value) => {
    setQuery(value);
    const el = document.getElementById("articles");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <BlogHero onSearch={handleSearch} />
      <BlogPosts query={query} onClear={() => setQuery("")} />
      <BlogNewsletter />
    </>
  );
};

export default Blog;