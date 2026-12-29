import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FiLayers,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiSearch,
  FiMessageSquare,
  FiBookOpen,
} from "react-icons/fi";
import useData from "../../../Hooks/useData";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const STATUS_BADGES = {
  approved:
    "bg-emerald-500/15 text-emerald-700 ring-emerald-500/30 dark:text-emerald-300",
  denied:
    "bg-rose-500/15 text-rose-700 ring-rose-500/30 dark:text-rose-300",
  pending:
    "bg-amber-500/15 text-amber-700 ring-amber-500/30 dark:text-amber-300",
};

const ManageClasses = () => {
  const [data = [], isLoading, refetch] = useData();
  const [axiosSecure] = useAxiosSecure();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [updatingKey, setUpdatingKey] = useState(null);

  const stats = useMemo(
    () => ({
      total: data.length,
      pending: data.filter((c) => !c.class_status || c.class_status === "pending").length,
      approved: data.filter((c) => c.class_status === "approved").length,
      denied: data.filter((c) => c.class_status === "denied").length,
    }),
    [data]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.filter((c) => {
      const status = c.class_status || "pending";
      if (statusFilter !== "all" && status !== statusFilter) return false;
      if (!q) return true;
      return [c.class_name, c.instructor_name, c.instructor_email]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q));
    });
  }, [data, search, statusFilter]);

  const getSwalTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    return {
      background: isDark ? "#0f172a" : "#ffffff",
      color: isDark ? "#f8fafc" : "#0f172a",
    };
  };

  const handleStatusChange = async (action, param, rowId) => {
    const theme = getSwalTheme();
    const endpoint = action === "approve" ? `/alldata/${param}` : `/deny/${param}`;
    const label = action === "approve" ? "Class Approved!" : "Class Denied!";

    setUpdatingKey(`${rowId}-${action}`);
    try {
      const { data: res } = await axiosSecure.patch(endpoint);
      if (res?.modifiedCount > 0 || res?.acknowledged) {
        await refetch();
        Swal.fire({
          ...theme,
          icon: action === "approve" ? "success" : "info",
          title: label,
          timer: 1400,
          showConfirmButton: false,
        });
      }
    } catch {
      Swal.fire({
        ...theme,
        icon: "error",
        title: "Action failed",
        text: "Could not update class status. Please try again.",
        confirmButtonColor: "#10b981",
      });
    } finally {
      setUpdatingKey(null);
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <Helmet>
        <title>Capture Academy | Manage Classes</title>
      </Helmet>

      {/* Header */}
      <div>
        <span className="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
          Admin Moderation
        </span>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Manage All Classes
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Review instructor submissions, approve quality courses, or send feedback.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total", value: stats.total, icon: FiLayers, color: "bg-slate-500/10 text-slate-700 dark:text-slate-300" },
          { label: "Pending", value: stats.pending, icon: FiClock, color: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
          { label: "Approved", value: stats.approved, icon: FiCheckCircle, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
          { label: "Denied", value: stats.denied, icon: FiXCircle, color: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {label}
              </p>
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${color}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
              {isLoading ? "—" : value}
            </p>
          </div>
        ))}
      </div>

      {/* Table Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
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

          <div className="flex flex-wrap gap-1.5">
            {["all", "pending", "approved", "denied"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  statusFilter === tab
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className="h-20 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-6 py-16 text-center text-sm text-slate-500 dark:text-slate-400">
            No classes match your current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-5 py-3.5">Class</th>
                  <th className="px-5 py-3.5">Instructor</th>
                  <th className="px-5 py-3.5">Price & Seats</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filtered.map((classInfo, index) => {
                  const status = classInfo.class_status || "pending";
                  const badgeStyle = STATUS_BADGES[status] || STATUS_BADGES.pending;

                  return (
                    <tr
                      key={classInfo._id || index}
                      className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-5 py-4 font-medium text-slate-400 dark:text-slate-500">
                        {String(index + 1).padStart(2, "0")}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3.5">
                          <div className="h-14 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200/70 dark:bg-slate-800 dark:ring-slate-700/70">
                            {classInfo.class_image ? (
                              <img
                                src={classInfo.class_image}
                                alt={classInfo.class_name || "Class"}
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-slate-400">
                                <FiBookOpen className="h-5 w-5" />
                              </div>
                            )}
                          </div>
                          <span className="max-w-[180px] truncate font-semibold text-slate-900 dark:text-white">
                            {classInfo.class_name}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {classInfo.instructor_name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {classInfo.instructor_email}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-col gap-1 text-xs">
                          <span className="font-semibold text-slate-900 dark:text-white">
                            ${Number(classInfo.price || 0).toFixed(2)}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400">
                            {classInfo.available_seats} seats
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${badgeStyle}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap items-center justify-end gap-2">
                          <button
                            type="button"
                            disabled={status === "approved" || Boolean(updatingKey)}
                            onClick={() =>
                              handleStatusChange("approve", classInfo.class_status, classInfo._id)
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <FiCheckCircle className="h-3.5 w-3.5" />
                            {updatingKey === `${classInfo._id}-approve` ? "..." : "Approve"}
                          </button>

                          <button
                            type="button"
                            disabled={status === "denied" || Boolean(updatingKey)}
                            onClick={() =>
                              handleStatusChange("deny", classInfo.class_status, classInfo._id)
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <FiXCircle className="h-3.5 w-3.5" />
                            {updatingKey === `${classInfo._id}-deny` ? "..." : "Deny"}
                          </button>

                          {status === "denied" && (
                            <Link
                              to="/dashboard/feedback"
                              state={classInfo}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            >
                              <FiMessageSquare className="h-3.5 w-3.5" />
                              Feedback
                            </Link>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default ManageClasses;