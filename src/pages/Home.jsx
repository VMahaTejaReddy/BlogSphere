import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import PostCard from "../components/PostCard";
import SearchBar from "../components/SearchBar";
import "../styles/pages.css";

const PAGE_SIZE = 10;
const API_URL = "https://jsonplaceholder.typicode.com/posts";

export default function Home() {
  const [query, setQuery] = useState(""); // What the user typed
  const [visible, setVisible] = useState(PAGE_SIZE); // How many posts to show

  const { data: posts, loading, error } = useFetch(API_URL);

  // Filter posts by title (case-insensitive). Fall back to [] while loading.
  const filteredPosts = (posts ?? []).filter((post) =>
    post.title.toLowerCase().includes(query.toLowerCase())
  );

  // Only show the first `visible` posts
  const visiblePosts = filteredPosts.slice(0, visible);

  if (loading) return <p className="status">Loading posts…</p>;
  if (error) return <p className="status status--error">Error: {error}</p>;

  return (
    <section className="page">
      <h1 className="page__heading">All Posts</h1>

      <SearchBar
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setVisible(PAGE_SIZE); // reset to page 1 whenever the search changes
        }}
      />

      <div className="post-grid">
        {visiblePosts.map((post) => (
          <PostCard
            key={post.id}
            id={post.id}
            title={post.title}
            body={post.body}
            userId={post.userId}
          />
        ))}
      </div>

      {/* Show "Load More" only when there are more posts to display */}
      {visible < filteredPosts.length && (
        <button
          className="load-more"
          onClick={() => setVisible((prev) => prev + PAGE_SIZE)}
        >
          Load More
        </button>
      )}
    </section>
  );
}