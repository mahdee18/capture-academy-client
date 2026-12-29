import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiUsers,
  FiPlus,
  FiMessageSquare,
  FiX,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import useAuth from "../../../Hooks/useAuth";
import { getEnrolledCount } from "../../../utils/modernMedia";

const STATUS_BADGES = {
  approved:
    "bg-emerald-500/15 text-emerald-700 ring-emerald-500/30 dark:text-emerald-300",
  denied:
    "bg-rose-500/15 text-rose-700 ring-rose-500/30 dark:text-rose-300",
  pending:
    "bg-amber-500/15 text-amber-700 ring-amber-500/30 dark:text-amber-300",
};

const MyClasses = () => {
  const [axiosSecure] = useAxiosSecure();
  const { user, loading: authLoading } = useAuth();
  const [activeFeedback, setActiveFeedback] = useState(null);

  const {
    data: addedClasses = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["my-classes", user?.email],
    enabled: !authLoading && Boolean(user?.email),
    queryFn: async () => {
      const res = await axiosSecure.get(`/add-class?email=${user.email}`);
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const stats = useMemo(
    () => ({
      total: addedClasses.length,
      approved: addedClasses.filter(
        (c) => String(c?.class_status || "").trim().toLowerCase() === "approved"
      ).length,
      pending: addedClasses.filter(
        (c) => !c?.class_status || String(c.class_status).trim().toLowerCase() === "pending"
      ).length,
      // Reads real MongoDB `enrolled_class` field via helper
      enrolled: addedClasses.reduce(
        (sum, c) => sum + getEnrolledCount(c),
        0
      ),
    }),
    [addedClasses]
  );

  const getFeedbackList = (feedback) => {
    if (Array.isArray(feedback)) return feedback.filter(Boolean);
    if (typeof feedback === "string" && feedback.trim()) return [feedback.trim()];
    return [];
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <Helmet>
        <title>Capture Academy | My Classes</title>
      </Helmet>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-700 dark:text-sky-400">
            Instructor Studio
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            My Classes
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track review status, student enrollments, and admin feedback.
          </p>
        </div>

        <Link
          to="/dashboard/add-class"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-500"
        >
          <FiPlus className="h-4 w-4" />
          Add New Class
        </Link>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total Classes", value: stats.total, icon: FiBookOpen, color: "bg-slate-500/10 text-slate-700 dark:text-slate-300" },
          { label: "Approved", value: stats.approved, icon: FiCheckCircle, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
          { label: "Pending", value: stats.pending, icon: FiClock, color: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
          { label: "Enrolled", value: stats.enrolled, icon: FiUsers, color: "bg-sky-500/10 text-sky-600 dark:text-sky-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {label}
              </p>
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${color}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {isLoading ? "—" : value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {isLoading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-16 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <FiAlertCircle className="h-8 w-8 text-rose-500" />
            <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              Failed to load your classes.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <FiRefreshCw className="h-3.5 w-3.5" />
              Retry
            </button>
          </div>
        ) : addedClasses.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <FiBookOpen className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-50">
              No classes published yet
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Share your photography expertise by creating your very first class.
            </p>
            <Link
              to="/dashboard/add-class"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              <FiPlus className="h-4 w-4" />
              Create First Class
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-5 py-3.5">Class Name</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Enrolled</th>
                  <th className="px-5 py-3.5 text-right">Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {addedClasses.map((cls, index) => {
                  const status = String(cls.class_status || "pending").trim().toLowerCase();
                  const badge = STATUS_BADGES[status] || STATUS_BADGES.pending;
                  const feedbackList = getFeedbackList(cls.feedback);
                  const enrolledCount = getEnrolledCount(cls);

                  return (
                    <tr
                      key={cls._id || index}
                      className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    >
                      <td className="px-5 py-4 font-medium tabular-nums text-slate-400 dark:text-slate-500">
                        {String(index + 1).padStart(2, "0")}
                      </td>
                      <td className="px-5 py-4 font-semibold text-slate-900 dark:text-slate-50">
                        {cls.class_name}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${badge}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4 tabular-nums text-slate-600 dark:text-slate-300">
                        {enrolledCount.toLocaleString()} student
                        {enrolledCount === 1 ? "" : "s"}
                      </td>
                      <td className="px-5 py-4 text-right">
                        {feedbackList.length > 0 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setActiveFeedback({
                                className: cls.class_name,
                                items: feedbackList,
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-600 hover:text-white dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-600 dark:hover:text-white"
                          >
                            <FiMessageSquare className="h-3.5 w-3.5" />
                            View ({feedbackList.length})
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">No feedback</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Feedback Modal */}
      {activeFeedback && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveFeedback(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400">
                  Admin Feedback
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-50">
                  {activeFeedback.className}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveFeedback(null)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {activeFeedback.items.map((note, idx) => (
                <p
                  key={idx}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                >
                  {note}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MyClasses;