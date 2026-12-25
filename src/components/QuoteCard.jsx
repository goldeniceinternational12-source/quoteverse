import { useState } from "react";
import {
  Heart,
  Copy,
  Check,
  Share2,
  Quote,
} from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";

export default function QuoteCard({ quote }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [copyStatus, setCopyStatus] = useState("idle");

  const favorite = isFavorite(quote.id);

  const quoteText = `"${quote.text}" — ${quote.author}`;

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable.");
      }

      await navigator.clipboard.writeText(quoteText);
      setCopyStatus("success");
    } catch (error) {
      console.error("Unable to copy quote:", error);
      setCopyStatus("error");
    }

    window.setTimeout(() => {
      setCopyStatus("idle");
    }, 2000);
  };

  const handleFavorite = () => {
    if (favorite) {
      removeFavorite(quote.id);
    } else {
      addFavorite(quote);
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "QuoteVerse",
          text: quoteText,
        });
      } else {
        await handleCopy();
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Unable to share quote:", error);
      }
    }
  };

  return (
    <article className="w-full max-w-3xl rounded-3xl border border-violet-100 bg-white p-7 shadow-xl shadow-violet-100/50 sm:p-12">
      <div className="mb-8 flex items-center justify-between">
        <span className="rounded-full bg-violet-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-violet-700">
          {quote.category}
        </span>

        <Quote size={35} className="text-violet-200" />
      </div>

      <blockquote className="text-center">
        <p className="font-serif text-2xl font-medium leading-relaxed text-gray-800 sm:text-4xl">
          "{quote.text}"
        </p>

        <footer className="mt-8">
          <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-violet-500" />
          <cite className="not-italic text-base font-bold text-violet-700">
            {quote.author}
          </cite>
        </footer>
      </blockquote>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-gray-100 pt-7">
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-violet-300 hover:bg-violet-50"
        >
          {copyStatus === "success" ? (
            <Check size={17} className="text-green-600" />
          ) : (
            <Copy size={17} />
          )}

          {copyStatus === "success"
            ? "Copied!"
            : copyStatus === "error"
              ? "Copy failed"
              : "Copy Quote"}
        </button>

        <button
          onClick={handleFavorite}
          aria-pressed={favorite}
          className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
            favorite
              ? "bg-rose-50 text-rose-600"
              : "border border-gray-200 text-gray-700 hover:bg-rose-50 hover:text-rose-600"
          }`}
        >
          <Heart size={17} fill={favorite ? "currentColor" : "none"} />
          {favorite ? "Saved" : "Favourite"}
        </button>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-violet-50"
        >
          <Share2 size={17} />
          Share
        </button>
      </div>

      {copyStatus === "error" && (
        <p role="status" className="mt-3 text-center text-xs text-red-600">
          Unable to copy. Please check your browser permissions.
        </p>
      )}
    </article>
  );
}
