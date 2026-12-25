import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Heart, Quote, Menu, X, Home } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";

export default function Navbar() {
  const { favorites } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 text-sm font-semibold transition ${
      isActive
        ? "text-violet-700"
        : "text-gray-500 hover:text-violet-700"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <nav className="container mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-700 text-white">
            <Quote size={21} />
          </span>

          <span className="text-xl font-extrabold tracking-tight text-gray-900">
            Quote<span className="text-violet-700">Verse</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <NavLink to="/" end className={linkStyle}>
            <Home size={17} />
            Home
          </NavLink>

          <NavLink to="/favorites" className={linkStyle}>
            <Heart size={17} />
            Favourites
            <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs text-violet-700">
              {favorites.length}
            </span>
          </NavLink>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition hover:bg-violet-50 md:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-4 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-5">
            <NavLink
              to="/"
              end
              onClick={() => setMenuOpen(false)}
              className={linkStyle}
            >
              <Home size={18} />
              Home
            </NavLink>

            <NavLink
              to="/favorites"
              onClick={() => setMenuOpen(false)}
              className={linkStyle}
            >
              <Heart size={18} />
              Favourites
              <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs text-violet-700">
                {favorites.length}
              </span>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
