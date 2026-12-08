import { Link } from "react-router-dom";

export default function CTASection({
  title = "Have an idea? Let's turn it into something real.",
  description = "Whether you need a custom business application, a management system, or a modern website, let's discuss your requirements.",
  buttonText = "Contact Me",
  to = "/contact",
}) {
  return (
    <section className="border-t border-zinc-200/80 bg-[#F7F7FA] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-900 p-6 sm:p-10 lg:flex-row lg:items-center lg:p-12">
          <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#635bff]/30 blur-3xl" />
          <div className="max-w-2xl">
            <h2 className="relative text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="relative mt-3 text-base text-zinc-300">{description}</p>
          </div>

          <Link
            to={to}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
          >
            {buttonText} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
