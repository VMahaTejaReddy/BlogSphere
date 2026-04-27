import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import UserCard from "../components/UserCard";
import "../styles/pages.css";

const BASE = "https://jsonplaceholder.typicode.com";

export default function UserProfile() {
  const { id } = useParams();

  // Fetch the user's info
  const { data: user, loading: userLoading, error: userError } = useFetch(
    `${BASE}/users/${id}`
  );

  // Fetch all posts written by this user
  const { data: userPosts, loading: postsLoading } = useFetch(
    `${BASE}/posts?userId=${id}`
  );

  if (userLoading || postsLoading) return <p className="status">Loading…</p>;
  if (userError) return <p className="status status--error">Something went wrong.</p>;

  return (
    <section className="page">
      {/* Render the UserCard with individual props */}
      <UserCard
        name={user.name}
        email={user.email}
        company={user.company}
        website={user.website}
      />

      <h2 className="page__subheading">
        Posts by {user.name}
      </h2>

      <ul className="user-posts">
        {/* Map over userPosts and render each as a list item with a link */}
        {userPosts &&
          userPosts.map((post) => (
            <li key={post.id}>
              <Link to={`/posts/${post.id}`}>{post.title}</Link>
            </li>
          ))}
      </ul>
    </section>
  );
}