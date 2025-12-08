import { useState } from "react";
import BlogData from "./BlogData.js";
import BlogCard from "./BlogCard.jsx";

function App() {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  const filteredBlogs = BlogData.filter((b) => {
    const catOK = category === "" || b.category === category;
    const searchOK = b.title.toLowerCase().includes(search.toLowerCase());
    return catOK && searchOK;
  });

  return (
    <div className="container">
      <h1>Blog Listing Page</h1>

      <div className="filters">
        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="">All</option>
          <option value="Tech">Tech</option>
          <option value="Career">Career</option>
          <option value="Travel">Travel</option>
          <option value="News">News</option>
        </select>

        <input
          type="text"
          placeholder="Search title..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="blog-list">
        {filteredBlogs.map((b, index) => (
          <BlogCard key={index} {...b} />
        ))}
      </div>
    </div>
  );
}

export default App;
