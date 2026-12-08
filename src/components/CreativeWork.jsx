const CREATIVE_CATEGORIES = [
  "Social Media Designs",
  "Branding",
  "Logo Design",
  "Posters",
  "YouTube Thumbnails",
  "Promotional Graphics",
];

const WORKING_PRINCIPLES = [
  {
    title: "Business-First Thinking",
    description:
      "Every technical decision starts with understanding the actual workflow and problem being solved.",
  },
  {
    title: "Clear Communication",
    description:
      "Honest timelines, transparent progress updates, and straightforward collaboration without unnecessary jargon.",
  },
  {
    title: "Clean & Maintainable Code",
    description:
      "Structured architecture and readable codebases that remain easy to extend and support over time.",
  },
];

export default function CreativeWork() {
  return (
    <section className="border-t border-gray-200/80 bg-[#FAFAF8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Creative Work (Separate & Supporting) */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 lg:col-span-5 sm:p-8">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
              Creative Work
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              Graphic Design Background
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Alongside software engineering, I have hands-on experience in
              visual communication and graphic design—helping brands and
              projects present themselves clearly.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {CREATIVE_CATEGORIES.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-gray-200 bg-[#FAFAF8] px-3 py-1.5 text-xs font-medium text-gray-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Working Principles & Trust */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 lg:col-span-7 sm:p-8">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
              Collaboration Values
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              How I Work With Clients
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {WORKING_PRINCIPLES.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-xl border border-gray-100 bg-[#FAFAF8] p-4"
                >
                  <h3 className="text-sm font-bold text-gray-900">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
