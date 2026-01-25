import "./NavBar.css";
import { NavLink } from "react-router-dom";

export default function NavBar({ role, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">Innsight</div>

      <div className="navbar-center">
        {role === "OWNER" && (
          <>
            <NavLink to="/" className="nav-link">My Properties</NavLink>
            <NavLink to="/owner/offers" className="nav-link">Offers</NavLink>
          </>
        )}
      </div>

      <div className="navbar-right">
        <span className="role-badge">{role}</span>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}
