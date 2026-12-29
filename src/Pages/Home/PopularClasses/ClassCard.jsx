import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiUsers,
  FiBookOpen,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";
import useData from "../../../Hooks/useData";
import {
  buildMediaMaps,
  getEnrolledCount,
  resolveClassPhoto,
  resolveInstructorPhoto,
} from "../../../utils/modernMedia";

const ClassThumbnail = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
        <FiBookOpen className="h-9 w-9" />
        <span className="text-xs font-medium">No preview image</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
};

const MiniAvatar = ({ src, name }) => {
  const [failed, setFailed] = useState(false);
  const initial = (name || "I").trim().charAt(0).toUpperCase();

  if (!src || failed) {
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-800">
        {initial}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name || "Instructor"}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-9 w-9 shrink-0 rounded-full object-cover object-top ring-2 ring-slate-100 dark:ring-slate-800"
    />
  );
};

const ClassCard = ({ limit }) => {
  const [rawData = [], isLoading, refetch, isError, error] = useData();

  // Built from full dataset so every card gets a guaranteed unique photo
  const mediaMaps = useMemo(() => buildMediaMaps(rawData), [rawData]);

  const approvedData = useMemo(() => {
    const list = Array.isArray(rawData)
      ? rawData.filter(
          (item) =>
            String(item?.class_status || "").trim().toLowerCase() === "approved"
        )
      : [];
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [rawData, limit]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="aspect-[16/10] w-full animate-pulse bg-slate-200 dark:bg-slate-800" />
            <div className="space-y-4 p-5">
              <div className="h-5 w-3/4 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-1/2 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
              </div>
              <div className="h-10 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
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
          Could not load classes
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

  if (approvedData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-slate-900">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <FiBookOpen className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-50">
          No approved classes found
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Classes will appear here once they are approved by an admin.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {approvedData.map((item, idx) => {
        const seats = Number(item.available_seats) || 0;
        const enrolled = getEnrolledCount(item);
        const isFull = seats <= 0;
        const isLow = seats > 0 && seats <= 5;

        const coverPhoto = resolveClassPhoto(item, mediaMaps, idx);
        const instructorPhoto = resolveInstructorPhoto(item, mediaMaps, idx);

        const seatDotClass = isFull
          ? "bg-rose-400"
          : isLow
            ? "bg-amber-400"
            : "bg-emerald-400";

        return (
          <article
            key={item._id}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/60 dark:hover:shadow-black/40"
          >
            {/* Cover Media */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <ClassThumbnail
                src={coverPhoto}
                alt={item.class_name || "Photography class"}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent"
              />

              <span className="absolute right-3 top-3 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold tabular-nums tracking-tight text-slate-900 shadow-md ring-1 ring-slate-900/5 dark:bg-slate-950 dark:text-emerald-400 dark:ring-emerald-500/30">
                ${Number(item.price || 0).toFixed(2)}
              </span>

              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-sm">
                <span className={`h-2 w-2 rounded-full ${seatDotClass}`} />
                {isFull
                  ? "Sold Out"
                  : isLow
                    ? `Only ${seats} left`
                    : `${seats} seats left`}
              </span>
            </div>

            {/* Solid Theme-Locked Card Body */}
            <div className="flex flex-1 flex-col justify-between bg-white p-5 dark:bg-slate-900">
              <div>
                <h3 className="line-clamp-2 text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-emerald-600 dark:text-slate-50 dark:group-hover:text-emerald-400">
                  {item.class_name}
                </h3>

                <div className="mt-4 flex items-center gap-3">
                  <MiniAvatar
                    src={instructorPhoto}
                    name={item.instructor_name}
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Instructor
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {item.instructor_name || "Capture Mentor"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                  <FiUsers className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  {enrolled.toLocaleString()} students
                </span>

                <Link
                  to="/allclasses"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-emerald-600 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  <span>{isFull ? "View Details" : "Explore Class"}</span>
                  <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default ClassCard;