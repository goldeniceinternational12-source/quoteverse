import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:text-left">
        <Link to="/" className="text-lg font-extrabold text-gray-900">
          Quote<span className="text-violet-700">Verse</span>
        </Link>

        <p className="flex items-center gap-1 text-sm text-gray-500">
          Made with <Heart size={15} className="fill-rose-500 text-rose-500" /> for quote lovers.
        </p>

        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} QuoteVerse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
