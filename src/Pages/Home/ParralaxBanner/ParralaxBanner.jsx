import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const ParralaxBanner = () => {
  return (
    <section className="relative my-6 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1570993492859-376b5c3f00da?auto=format&fit=crop&w=1800&q=80"
        alt="Professional DSLR camera on a studio desk"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Rich layered dark gradient scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-emerald-950/70" />

      <div className="relative mx-auto flex min-h-[380px] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300 backdrop-blur-sm">
          Online Photography Academy
        </span>
        <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          Elevate Your Craft With Our Top-Rated Courses
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
          Build real-world shooting confidence, master editing workflows, and create a standout portfolio from anywhere.
        </p>
        <Link
          to="/allclasses"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-400"
        >
          Start Learning Now
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
};

export default ParralaxBanner;