import { useState } from "react";
import { FiStar, FiCheck } from "react-icons/fi";

const StudentAvatar = ({ src, name }) => {
  const [failed, setFailed] = useState(false);
  const initial = (name || "S").trim().charAt(0).toUpperCase();

  return (
    <div className="relative h-12 w-12 shrink-0">
      {!src || failed ? (
        <span className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-sm font-bold text-white ring-2 ring-emerald-500/20">
          {initial}
        </span>
      ) : (
        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full rounded-full object-cover object-top ring-2 ring-slate-100 dark:ring-slate-800"
        />
      )}
      <span
        title="Verified Student"
        className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white dark:ring-slate-900"
      >
        <FiCheck className="h-2.5 w-2.5 stroke-[3]" />
      </span>
    </div>
  );
};

const TestimonialCard = ({ item }) => {
  const { name, role, course, rating, date, avatar, quote } = item;

  return (
    <blockquote className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/50 dark:hover:shadow-black/40">
      <div>
        {/* Rating & Date */}
        <div className="flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-0.5"
            aria-label={`${rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <FiStar
                key={i}
                className={`h-4 w-4 ${
                  i < rating
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-300 dark:text-slate-700"
                }`}
              />
            ))}
          </div>
          {date && (
            <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {date}
            </span>
          )}
        </div>

        {/* Course Pill */}
        {course && (
          <span className="mt-3 inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
            {course}
          </span>
        )}

        {/* Quote */}
        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          “{quote}”
        </p>
      </div>

      {/* Author */}
      <footer className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
        <StudentAvatar src={avatar} name={name} />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
            {name}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {role}
          </p>
        </div>
      </footer>
    </blockquote>
  );
};

export default TestimonialCard;