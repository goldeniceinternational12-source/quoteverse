import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#faf9f6] px-5 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-[4px] text-violet-600">
          QuoteVerse
        </p>

        <h1 className="mt-4 text-8xl font-black text-violet-900">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-gray-800">
          Page Not Found
        </h2>

        <p className="mt-3 text-sm text-gray-500">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="mt-8 inline-block rounded-xl bg-violet-700 px-7 py-4 text-sm font-bold text-white transition hover:bg-violet-800"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
