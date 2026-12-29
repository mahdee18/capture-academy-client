import { useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  FiUsers,
  FiLayers,
  FiClock,
  FiCheckCircle,
  FiTrendingUp,
  FiArrowRight,
  FiBookOpen,
  FiShield,
} from "react-icons/fi";
import useAuth from "../../../Hooks/useAuth";
import useData from "../../../Hooks/useData";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { getEnrolledCount, resolveClassPhoto } from "../../../utils/modernMedia";

const STATUS_BADGES = {
  approved:
    "bg-emerald-500/15 text-emerald-700 ring-emerald-500/30 dark:text-emerald-300",
  denied:
    "bg-rose-500/15 text-rose-700 ring-rose-500/30 dark:text-rose-300",
  pending:
    "bg-amber-500/15 text-amber-700 ring-amber-500/30 dark:text-amber-300",
};

const AdminHome = () => {
  const { user } = useAuth();
  const [classes = [], classesLoading] = useData();
  const [axiosSecure] = useAxiosSecure();

  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const stats = useMemo(() => {
    const approved = classes.filter(
      (c) => String(c?.class_status || "").trim().toLowerCase() === "approved"
    ).length;
    const pending = classes.filter(
      (c) => !c?.class_status || String(c.class_status).trim().toLowerCase() === "pending"
    ).length;
    const denied = classes.filter(
      (c) => String(c?.class_status || "").trim().toLowerCase() === "denied"
    ).length;

    // Reads real MongoDB `enrolled_class` field via helper
    const totalEnrolled = classes.reduce(
      (sum, c) => sum + getEnrolledCount(c),
      0
    );

    const admins = users.filter((u) => u.role === "admin").length;
    const instructors = users.filter((u) => u.role === "instructor").length;
    const students = users.filter((u) => !u.role || u.role === "student").length;

    return {
      totalClasses: classes.length,
      approved,
      pending,
      denied,
      totalEnrolled,
      totalUsers: users.length,
      admins,
      instructors,
      students,
    };
  }, [classes, users]);

  const recentClasses = useMemo(() => [...classes].slice(-5).reverse(), [classes]);
  const pct = (part, total) => (total > 0 ? Math.round((part / total) * 100) : 0);
  const loading = classesLoading || usersLoading;

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <Helmet>
        <title>Capture Academy | Admin Overview</title>
      </Helmet>

      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-7 text-white shadow-xl sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <FiShield className="h-3.5 w-3.5" />
              Admin Overview
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Welcome back, {user?.displayName || "Admin"}
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-slate-300">
              Monitor instructor submissions, platform users, and enrollment momentum at a glance.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/dashboard/manage-class"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Review Classes
              <FiArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/dashboard/manage-user"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Manage Users
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Users",
            value: stats.totalUsers,
            icon: FiUsers,
            accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
          },
          {
            label: "Total Classes",
            value: stats.totalClasses,
            icon: FiLayers,
            accent: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
          },
          {
            label: "Pending Review",
            value: stats.pending,
            icon: FiClock,
            accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
          },
          {
            label: "Total Enrolled",
            value: stats.totalEnrolled,
            icon: FiTrendingUp,
            accent: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
          },
        ].map(({ label, value, icon: Icon, accent }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {label}
              </p>
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
              {loading ? "—" : value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {/* Distribution Bars */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Class Approval Breakdown
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Status distribution across {stats.totalClasses} submitted classes
          </p>
          <div className="mt-6 space-y-4">
            {[
              { label: "Approved", count: stats.approved, bar: "bg-emerald-500" },
              { label: "Pending", count: stats.pending, bar: "bg-amber-500" },
              { label: "Denied", count: stats.denied, bar: "bg-rose-500" },
            ].map(({ label, count, bar }) => {
              const p = pct(count, stats.totalClasses);
              return (
                <div key={label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-semibold tabular-nums">
                    <span className="text-slate-700 dark:text-slate-200">{label}</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {count} ({p}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${bar}`}
                      style={{ width: `${p}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            User Role Distribution
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Active accounts across {stats.totalUsers} registered users
          </p>
          <div className="mt-6 space-y-4">
            {[
              { label: "Students", count: stats.students, bar: "bg-emerald-500" },
              { label: "Instructors", count: stats.instructors, bar: "bg-sky-500" },
              { label: "Admins", count: stats.admins, bar: "bg-amber-500" },
            ].map(({ label, count, bar }) => {
              const p = pct(count, stats.totalUsers);
              return (
                <div key={label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-semibold tabular-nums">
                    <span className="text-slate-700 dark:text-slate-200">{label}</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {count} ({p}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${bar}`}
                      style={{ width: `${p}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Submissions */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Recent Class Submissions
          </h2>
          <Link
            to="/dashboard/manage-class"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
          >
            View all
            <FiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
            ))}
          </div>
        ) : recentClasses.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
            <FiCheckCircle className="mb-2 h-6 w-6 text-emerald-500" />
            No class submissions yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentClasses.map((cls) => {
              const status = String(cls.class_status || "pending").trim().toLowerCase();
              const badge = STATUS_BADGES[status] || STATUS_BADGES.pending;
              const imgUrl = resolveClassPhoto(cls);

              return (
                <div
                  key={cls._id}
                  className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={cls.class_name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-400">
                          <FiBookOpen className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {cls.class_name}
                      </p>
                      <p className="truncate text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        {cls.instructor_name} • ${Number(cls.price || 0).toFixed(2)} •{" "}
                        {getEnrolledCount(cls).toLocaleString()} enrolled
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${badge}`}
                  >
                    {status}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminHome;