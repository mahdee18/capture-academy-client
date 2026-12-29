import { Fade } from "react-awesome-reveal";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import InstructorCards from "./InstructorCards";

const PopularInstructor = () => {
  return (
    <section className="py-16 sm:py-24">
      <Fade direction="up" triggerOnce>
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Industry Mentors
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Our Expert Instructors
            </h2>
            <p className="mt-2.5 text-base text-slate-600 dark:text-slate-400">
              Learn directly from award-winning photographers shaping modern visual storytelling.
            </p>
          </div>
          <Link
            to="/instructor"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400"
          >
            Meet all instructors
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Fade>

      <InstructorCards />
    </section>
  );
};

export default PopularInstructor;