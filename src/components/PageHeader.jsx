export default function PageHeader({ eyebrow, title, italicAccent, description }) {
  return (
    <section className="relative overflow-hidden border-b border-gray-200/80 bg-[#FAFAF8] pt-24 pb-10 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute right-[-12rem] top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-blue-100/50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-600 sm:text-xs">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-4xl text-[2.35rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-gray-900 sm:text-5xl lg:text-6xl">
          {title}{" "}
          {italicAccent && (
            <span className="font-serif-display font-normal italic text-blue-600">
              {italicAccent}
            </span>
          )}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
