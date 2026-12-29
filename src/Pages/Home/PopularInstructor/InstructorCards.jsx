import { useMemo } from "react";
import { Fade } from "react-awesome-reveal";
import { FiMail, FiBookOpen, FiUser } from "react-icons/fi";
import useData from "../../../Hooks/useData";

const InstructorCards = ({ limit }) => {
  const [rawData = []] = useData();

  // Deduplicate instructors by email (or name fallback) and count their classes
  const instructors = useMemo(() => {
    if (!Array.isArray(rawData)) return [];
    const map = new Map();

    rawData.forEach((item) => {
      const key = (item.instructor_email || item.instructor_name || "").trim().toLowerCase();
      if (!key) return;

      if (map.has(key)) {
        map.get(key).classCount += 1;
      } else {
        map.set(key, {
          _id: item._id || key,
          instructor_name: item.instructor_name || "Instructor",
          instructor_email: item.instructor_email || "",
          instructor_image: item.instructor_image || "",
          classCount: 1,
        });
      }
    });

    const list = Array.from(map.values());
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [rawData, limit]);

  if (instructors.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-8 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="h-24 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="mt-5 h-5 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-slate-100 dark:bg-slate-800/70" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <Fade direction="up" triggerOnce>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {instructors.map((instructor) => (
          <article
            key={instructor._id}
            className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/60 hover:shadow-xl hover:shadow-emerald-500/10 dark:border-slate-800 dark:bg-slate-900/85 dark:hover:border-emerald-500/40"
          >
            {/* Subtle top accent gradient */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-20 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-transparent"
            />

            {/* Avatar */}
            <div className="relative mt-2 h-28 w-28 overflow-hidden rounded-2xl bg-slate-100 shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-105 dark:bg-slate-800 dark:ring-slate-900">
              {instructor.instructor_image ? (
                <img
                  src={instructor.instructor_image}
                  alt={instructor.instructor_name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-slate-400">
                  <FiUser className="h-10 w-10" />
                </div>
              )}
            </div>

            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <FiBookOpen className="h-3.5 w-3.5" />
              {instructor.classCount}{" "}
              {instructor.classCount === 1 ? "Class" : "Classes"}
            </span>

            <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {instructor.instructor_name}
            </h3>

            {instructor.instructor_email && (
              <a
                href={`mailto:${instructor.instructor_email}`}
                className="mt-2 inline-flex max-w-full items-center gap-2 text-sm text-slate-500 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
              >
                <FiMail className="h-4 w-4 shrink-0" />
                <span className="truncate">{instructor.instructor_email}</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </Fade>
  );
};

export default InstructorCards;