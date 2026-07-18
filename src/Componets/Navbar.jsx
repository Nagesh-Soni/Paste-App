import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkStyle = ({ isActive }) =>
    `block px-3 py-2 rounded-md transition-all duration-200 ${
      isActive
        ? "bg-cyan-500/20 text-cyan-400"
        : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
    }`;

  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-xl font-bold text-white tracking-wide">
          PasteApp
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-3">
          <NavLink to="/" end className={navLinkStyle}>
            Home
          </NavLink>

          <NavLink to="/paste" className={navLinkStyle}>
            Paste
          </NavLink>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-6 pb-4">
          <NavLink
            to="/"
            end
            className={navLinkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/paste"
            className={navLinkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Paste
          </NavLink>
        </div>
      )}
    </nav>
  );
}

export default Navbar;