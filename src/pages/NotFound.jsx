import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found | Muhammad Muhadis";
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-6 pt-36 pb-28 text-center">
      <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
        404
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-gray-600">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Return Home →
      </Link>
    </section>
  );
}
