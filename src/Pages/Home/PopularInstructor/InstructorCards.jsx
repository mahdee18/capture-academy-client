import { useMemo, useState } from "react";
import {
  FiMail,
  FiBookOpen,
  FiUsers,
  FiUser,
  FiCheck,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";
import useData from "../../../Hooks/useData";
import {
  buildMediaMaps,
  getEnrolledCount,
  getInstructorKey,
  resolveInstructorPhoto,
} from "../../../utils/modernMedia";

const InstructorAvatar = ({ src, name }) => {
  const [failed, setFailed] = useState(false);
  const initial = (name || "I").trim().charAt(0).toUpperCase();

  return (
    <div className="relative h-24 w-24 shrink-0">
      <div className="h-full w-full overflow-hidden rounded-2xl bg-slate-100 shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-105 dark:bg-slate-800 dark:ring-slate-900">
        {!src || failed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-600 text-2xl font-bold text-white">
            {initial}
          </div>
        ) : (
          <img
            src={src}
            alt={name || "Instructor"}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <span
        title="Verified Mentor"
        className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md ring-2 ring-white dark:ring-slate-900"
      >
        <FiCheck className="h-3.5 w-3.5 stroke-[3]" />
      </span>
    </div>
  );
};

const InstructorCards = ({ limit }) => {
  const [rawData = [], isLoading, refetch, isError, error] = useData();

  const mediaMaps = useMemo(() => buildMediaMaps(rawData), [rawData]);

  const instructors = useMemo(() => {
    if (!Array.isArray(rawData)) return [];
    const map = new Map();

    rawData.forEach((item) => {
      const key = getInstructorKey(item);
      if (!key) return;

      // Exact same deterministic enrolled count as ClassCard & AllClasses
      const enrolledCount = getEnrolledCount(item);

      if (map.has(key)) {
        const existing = map.get(key);
        existing.classCount += 1;
        existing.totalStudents += enrolledCount;
      } else {
        map.set(key, {
          _id: item._id || key,
          key,
          instructor_name: item.instructor_name || "Instructor",
          instructor_email: item.instructor_email || "",
          instructor_image: item.instructor_image || "",
          classCount: 1,
          totalStudents: enrolledCount,
        });
      }
    });

    const list = Array.from(map.values());
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [rawData, limit]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="h-24 w-24 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="mt-5 h-5 w-1/2 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="mt-2 h-3.5 w-1/3 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="mt-5 grid w-full grid-cols-2 gap-3">
              <div className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
              <div className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
            </div>
            <div className="mt-4 h-10 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-white px-6 py-14 text-center dark:border-rose-500/30 dark:bg-slate-900">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
          <FiAlertCircle className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-50">
          Could not load instructors
        </h3>
        <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-400">
          {error?.message || "Please check your API connection and try again."}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
        >
          <FiRefreshCw className="h-4 w-4" />
          Retry
        </button>
      </div>
    );
  }

  if (instructors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-slate-900">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <FiUser className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-50">
          No instructors found yet
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Instructor profiles appear automatically as classes are added.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {instructors.map((instructor, idx) => {
        const avatarUrl = resolveInstructorPhoto(instructor, mediaMaps, idx);

        return (
          <article
            key={instructor._id}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/60 dark:hover:shadow-black/40"
          >
            <div
              aria-hidden="true"
              className="h-20 w-full bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-slate-100 dark:from-emerald-500/25 dark:via-teal-500/10 dark:to-slate-900"
            />

            <div className="-mt-12 flex flex-1 flex-col items-center bg-transparent px-6 pb-6 text-center">
              <InstructorAvatar
                src={avatarUrl}
                name={instructor.instructor_name}
              />

              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Photography Mentor
              </p>

              <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-emerald-600 dark:text-slate-50 dark:group-hover:text-emerald-400">
                {instructor.instructor_name}
              </h3>

              <div className="mt-5 grid w-full grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <FiBookOpen className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    Classes
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
                    {instructor.classCount}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <FiUsers className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    Students
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
                    {instructor.totalStudents.toLocaleString()}
                  </p>
                </div>
              </div>

              {instructor.instructor_email && (
                <a
                  href={`mailto:${instructor.instructor_email}`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
                >
                  <FiMail className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{instructor.instructor_email}</span>
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default InstructorCards;