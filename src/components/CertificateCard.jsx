export default function CertificateCard({ certificate, onPreview }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-[#FAFAF8] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-lg">
      <button
        type="button"
        onClick={() => onPreview?.(certificate)}
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-gray-200 bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        aria-label={`View ${certificate.title} certificate`}
      >
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate from ${certificate.issuer}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 rounded-lg bg-gray-900/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          Click to enlarge
        </span>
      </button>

      <div className="p-5">
        <div className="flex items-center justify-between text-xs font-medium text-gray-500">
          <span className="font-semibold text-blue-600">
            {certificate.category}
          </span>
          <span>{certificate.year}</span>
        </div>
        <h3 className="mt-2 text-lg font-bold text-gray-900">
          {certificate.title}
        </h3>
        <p className="mt-1 text-sm text-gray-600">{certificate.issuer}</p>
      </div>
    </article>
  );
}
