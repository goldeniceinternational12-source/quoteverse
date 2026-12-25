import { Link } from "react-router-dom";
import { Heart, ArrowLeft, Bookmark, Sparkles } from "lucide-react";

import QuoteCard from "../components/QuoteCard";
import { useFavorites } from "../context/FavoritesContext";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <main className="min-h-screen bg-[#faf9f6] px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-violet-700 transition hover:text-violet-900"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mt-10 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
            <Heart size={30} fill="currentColor" />
          </span>

          <p className="mt-6 text-xs font-bold uppercase tracking-[4px] text-violet-600">
            Your personal collection
          </p>

          <h1 className="mt-3 text-4xl font-black text-gray-900">
            Favourite Quotes
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Keep the words that inspire you close.
          </p>

          <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-bold text-violet-700">
            <Bookmark size={16} />
            {favorites.length} Saved {favorites.length === 1 ? "Quote" : "Quotes"}
          </span>
        </div>

        {favorites.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-dashed border-violet-200 bg-white px-6 py-16 text-center">
            <Sparkles className="mx-auto text-violet-400" size={40} />

            <h2 className="mt-5 text-2xl font-bold text-gray-800">
              No favourites yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
              You haven't saved any quotes yet. Visit the homepage
              and tap the Favourite button on any quote you love.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-700 px-7 py-4 text-sm font-bold text-white transition hover:bg-violet-800"
            >
              Discover Quotes
            </Link>
          </div>
        ) : (
          <div className="mt-14 grid gap-8">
            {favorites.map((quote) => (
              <QuoteCard key={quote.id} quote={quote} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
