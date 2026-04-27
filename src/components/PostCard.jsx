import { Link } from "react-router-dom";
import "../styles/postcard.css";

export default function PostCard({ id, title, body, userId }) {
  return (
    <article className="post-card">
      <h2 className="post-card__title">
        {/* Link to the post detail page */}
        <Link to={`/posts/${id}`}>{title}</Link>
      </h2>

      <p className="post-card__body">
        {/* Show a preview of the body — first 100 characters followed by "..." */}
        {body.slice(0, 100)}...
      </p>

      <footer className="post-card__footer">
        {/* Link to the author's profile page */}
        By <Link to={`/users/${userId}`}>User #{userId}</Link>
      </footer>
    </article>
  );
}