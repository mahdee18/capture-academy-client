import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiDollarSign,
  FiSearch,
  FiAlertCircle,
  FiRefreshCw,
  FiArrowRight,
  FiMail,
} from "react-icons/fi";
import useEnrolledClasses from "../../../Hooks/useEnrolledClasses";

const EnrolledClass = () => {
  const { data: enrolled = [], isLoading, isError, refetch } = useEnrolledClasses();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return enrolled;
    return enrolled.filter((item) =>
      [item.className, item.InstructorName, item.email]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q))
    );
  }, [enrolled, search]);

  const totalSpent = useMemo(
    () => enrolled.reduce((sum, item) => sum + (Number(item.price) || 0), 0),
    [enrolled]
  );

  const uniqueInstructors = useMemo(
    () =>
      new Set(enrolled.map((item) => item.InstructorName).filter(Boolean)).size,
    [enrolled]
  );

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <Helmet>
        <title>Capture Academy | Enrolled Classes</title>
      </Helmet>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Learning Library
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            My Enrolled Classes
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track every class you have unlocked and jump back into learning.
          </p>
        </div>

        <Link
          to="/allclasses"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:bg-emerald-500"
        >
          Browse More Classes
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Enrolled Classes
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FiBookOpen className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {isLoading ? "—" : enrolled.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Invested
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
              <FiDollarSign className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {isLoading ? "—" : `$${totalSpent.toFixed(2)}`}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Instructors
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <FiMail className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {isLoading ? "—" : uniqueInstructors}
          </p>
        </div>
      </div>

      {/* Main Card Container */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-slate-200/80 p-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="relative w-full sm:max-w-xs">
            <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search class or instructor..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900"
            />
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Showing {filtered.length} of {enrolled.length} classes
          </p>
        </div>

        {/* Loading Skeleton */}
        {isLoading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="flex items-center gap-4 rounded-xl border border-slate-100 p-3 dark:border-slate-800"
              >
                <div className="h-14 w-24 shrink-0 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-3 w-1/4 animate-pulse rounded bg-slate-100 dark:bg-slate-800/70" />
                </div>
                <div className="h-6 w-16 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <FiAlertCircle className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              Could not load enrolled classes
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Please check your connection and try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              <FiRefreshCw className="h-4 w-4" />
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FiBookOpen className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              {search ? "No matching classes found" : "No enrolled classes yet"}
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              {search
                ? "Try clearing your search term to see all enrolled classes."
                : "Explore our catalog and enroll in your first photography class."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-5 py-3.5">Class</th>
                  <th className="px-5 py-3.5">Instructor</th>
                  <th className="px-5 py-3.5">Account Email</th>
                  <th className="px-5 py-3.5 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filtered.map((item, index) => (
                  <tr
                    key={item._id || item.transectionId || index}
                    className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-4 font-medium text-slate-400 dark:text-slate-500">
                      {String(index + 1).padStart(2, "0")}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3.5">
                        <div className="h-14 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200/70 dark:bg-slate-800 dark:ring-slate-700/70">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.className || "Enrolled class"}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-slate-400">
                              <FiBookOpen className="h-5 w-5" />
                            </div>
                          )}
                        </div>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {item.className}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                      {item.InstructorName}
                    </td>
                    <td className="px-5 py-4 text-slate-500 dark:text-slate-400">
                      {item.email}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        ${Number(item.price || 0).toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default EnrolledClass;