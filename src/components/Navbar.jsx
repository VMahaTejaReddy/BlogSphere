import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="navbar__brand">BlogSphere</span>
      <ul className="navbar__links">
        <li>
          {/* NavLink automatically adds className="active" when its
              `to` path matches the current browser URL */}
          <NavLink to="/" end>
            Home
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}