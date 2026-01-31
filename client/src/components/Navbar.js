import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const initial = user?.name?.[0]?.toUpperCase() || "U";

  // 🌙 APPLY DARK MODE
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  // close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 onClick={() => navigate("/")}>Home</h2>

      <div className="nav-right">
        <Link to="/create">Create Blog</Link>

        <button onClick={() => setDark(!dark)}>
          {dark ? "☀️" : "🌙"}
        </button>

        <div ref={dropdownRef} className="profile">
          <div onClick={() => setOpen(!open)} className="avatar">
            {initial}
          </div>

          {open && (
            <div className="dropdown">
              <p>{user.name}</p>
              <button onClick={logout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
