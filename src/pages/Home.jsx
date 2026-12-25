import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  RefreshCw,
  Heart,
  ArrowRight,
  Lightbulb,
  Target,
  Sun,
  Smile,
  BookOpen,
} from "lucide-react";

import QuoteCard from "../components/QuoteCard";
import quotes from "../data/quotes";

const categories = [
  { name: "All", icon: BookOpen, color: "bg-violet-100 text-violet-600" },
  { name: "Motivation", icon: Target, color: "bg-orange-100 text-orange-600" },
  { name: "Inspiration", icon: Lightbulb, color: "bg-violet-100 text-violet-600" },
  { name: "Success", icon: Sparkles, color: "bg-emerald-100 text-emerald-600" },
  { name: "Happiness", icon: Smile, color: "bg-pink-100 text-pink-600" },
  { name: "Life", icon: Sun, color: "bg-amber-100 text-amber-600" },
];

function getRandomFromList(list, currentId = null) {
  if (list.length === 0) return null;

  const available = list.filter((quote) => quote.id !== currentId);
  const choices = available.length > 0 ? available : list;

  return choices[Math.floor(Math.random() * choices.length)];
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [currentQuote, setCurrentQuote] = useState(() =>
    getRandomFromList(quotes)
  );

  const filteredQuotes =
    selectedCategory === "All"
      ? quotes
      : quotes.filter(
          (quote) => quote.category === selectedCategory
        );

  const handleNewQuote = () => {
    setCurrentQuote((previousQuote) =>
      getRandomFromList(filteredQuotes, previousQuote?.id)
    );
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    const matchingQuotes =
      category === "All"
        ? quotes
        : quotes.filter((quote) => quote.category === category);

    setCurrentQuote(getRandomFromList(matchingQuotes));
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-950 via-violet-900 to-indigo-900 px-5 py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[3px] text-violet-200">
            <Sparkles size={15} />
            Daily Inspiration
          </span>

          <h1 className="mt-8 text-4xl font-black leading-tight sm:text-6xl">
            Words That Inspire.
            <span className="block text-violet-300">
              Thoughts That Transform.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-violet-100 sm:text-lg">
            Discover powerful words, find daily inspiration, and save
            the quotes that make a difference in your life.
          </p>

          <a
            href="#daily-quote"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-violet-900 transition hover:bg-violet-100"
          >
            Explore Quotes <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section id="daily-quote" className="px-5 py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[4px] text-violet-600">
              Your Moment of Inspiration
            </p>

            <h2 className="mt-3 text-3xl font-black text-gray-900 sm:text-4xl">
              {selectedCategory === "All"
                ? "Today's Random Quote"
                : `${selectedCategory} Quotes`}
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Discover words that make a difference.
            </p>
          </div>

          {currentQuote && <QuoteCard quote={currentQuote} />}

          <button
            onClick={handleNewQuote}
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-violet-700 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-800"
          >
            <RefreshCw size={18} />
            Generate New Quote
          </button>

          <p className="mt-4 text-xs text-gray-400">
            {filteredQuotes.length} quotes available in this category.
          </p>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[4px] text-violet-600">
              Explore by feeling
            </p>

            <h2 className="mt-3 text-3xl font-black text-gray-900">
              Find Your Inspiration
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Choose a category to discover related quotes.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {categories.map((category) => {
              const Icon = category.icon;
              const active = selectedCategory === category.name;

              return (
                <button
                  key={category.name}
                  onClick={() => handleCategoryChange(category.name)}
                  aria-pressed={active}
                  className={`rounded-2xl border p-5 text-center transition hover:-translate-y-1 hover:shadow-lg ${
                    active
                      ? "border-violet-400 bg-violet-50 shadow-md"
                      : "border-gray-100 bg-[#faf9f6]"
                  }`}
                >
                  <span className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${category.color}`}>
                    <Icon size={23} />
                  </span>

                  <h3 className="mt-3 text-sm font-bold text-gray-800">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    {category.name === "All"
                      ? quotes.length
                      : quotes.filter(
                          (quote) => quote.category === category.name
                        ).length}{" "}
                    quotes
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-7 rounded-3xl bg-violet-950 p-9 text-center text-white sm:flex-row sm:p-12 sm:text-left">
          <div>
            <span className="flex items-center justify-center gap-2 text-sm font-semibold text-violet-300 sm:justify-start">
              <Heart size={17} /> Your personal collection
            </span>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              Keep Your Favourite Words Close.
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-violet-200">
              Save the quotes you love and return to them whenever
              you need a little inspiration.
            </p>
          </div>

          <Link
            to="/favorites"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-violet-950 transition hover:bg-violet-100"
          >
            My Favourites <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
