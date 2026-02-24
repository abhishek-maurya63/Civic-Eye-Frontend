import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import "./Navbar.scss";

const Navbar = () => {
  const user = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  const authLinks = (
    <>
      <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
        Home
      </NavLink>
      <NavLink
        to="/issues"
        className={linkClass}
        onClick={() => setOpen(false)}
      >
        Issues
      </NavLink>
      <NavLink
        to="/profile"
        className={linkClass}
        onClick={() => setOpen(false)}
      >
        Profile
      </NavLink>
      <button className="btn-logout" onClick={() => setOpen(false)}>
        Logout
      </button>
    </>
  );

  const guestLinks = (
    <>
      <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>
        Login
      </NavLink>
      <NavLink
        to="/register"
        className={linkClass}
        onClick={() => setOpen(false)}
      >
        Register
      </NavLink>
    </>
  );

  return (
    <header className="navbar">
      <nav className="nav-container">
        <div className="brand">CivicEye</div>

        <div className="nav-desktop">
          {user?.isAuthenticated ? authLinks : guestLinks}
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="visually-hidden">Open main menu</span>
          {open ? (
            <svg
              className="icon"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="icon"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      <div id="mobile-menu" className={"mobile-menu" + (open ? " open" : "")}>
        <div className="mobile-links">
          {user?.isAuthenticated ? authLinks : guestLinks}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
