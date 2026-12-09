import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found | Muhammad Muhadis";
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-6 pt-36 pb-28 text-center">
      <p className="not-found-eyebrow font-mono-code text-xs font-semibold uppercase tracking-widest">
        404
      </p>
      <h1 className="not-found-title mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
        Page Not Found
      </h1>
      <p className="not-found-copy mt-4 text-base">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="not-found-action mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
      >
        Return Home →
      </Link>
    </section>
  );
}
