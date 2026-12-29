const SectionTitle = ({ image, title, subtitle }) => {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/80">
      <img
        src={image}
        alt={title || "Capture Academy banner"}
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-emerald-950/75"
      />

      <div className="relative mx-auto flex min-h-[280px] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[340px] sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300 backdrop-blur-sm">
          Capture Academy
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default SectionTitle;