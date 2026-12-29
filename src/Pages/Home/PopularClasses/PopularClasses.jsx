import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import ClassCard from "./ClassCard";

const PopularClasses = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Curated Curriculum
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Our Popular Classes
        </h2>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          Experience the art of photography through hands-on lessons led by passionate mentors.
        </p>
      </div>

      {/* Show only 6 approved classes on the homepage */}
      <ClassCard limit={6} />

      {/* Bottom CTA Button */}
      <div className="mt-12 flex justify-center">
        <Link
          to="/allclasses"
          className="group inline-flex items-center gap-2.5 rounded-full bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-emerald-600/25 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
        >
          <span>View All Classes</span>
          <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
};

export default PopularClasses;