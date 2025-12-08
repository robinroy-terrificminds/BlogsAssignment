function BlogCard({ title, category, author, date, content }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p><strong>Category:</strong> {category}</p>
      <p><strong>Author:</strong> {author}</p>
      <p><strong>Date:</strong> {date}</p>
      <p>{content}</p>
    </div>
  );
}

export default BlogCard;
