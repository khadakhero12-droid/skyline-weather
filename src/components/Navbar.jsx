import { NavLink } from "react-router-dom";
import { useSettings } from "../context/SettingsContext.jsx";

export default function Navbar() {
  const { theme, toggleTheme } = useSettings();
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <span className="navbar__brand">Skyline</span>
        <nav aria-label="Main">
          <ul className="navbar__links">
            <li><NavLink to="/" end>Weather</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
        <button
          className="btn btn--ghost"
          onClick={toggleTheme}
          aria-pressed={theme === "dark"}
        >
          {theme === "dark" ? "Dark mode" : "Light mode"}
        </button>
      </div>
    </header>
  );
}
