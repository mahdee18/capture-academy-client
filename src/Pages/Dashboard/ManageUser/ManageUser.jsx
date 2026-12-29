import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import {
  FiUsers,
  FiShield,
  FiAward,
  FiUser,
  FiSearch,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const ROLE_STYLES = {
  admin:
    "bg-amber-500/15 text-amber-700 ring-amber-500/30 dark:text-amber-300",
  instructor:
    "bg-sky-500/15 text-sky-700 ring-sky-500/30 dark:text-sky-300",
  student:
    "bg-emerald-500/15 text-emerald-700 ring-emerald-500/30 dark:text-emerald-300",
};

const ManageUser = () => {
  const [axiosSecure] = useAxiosSecure();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);

  const {
    data: users = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const stats = useMemo(
    () => ({
      total: users.length,
      admins: users.filter((u) => u.role === "admin").length,
      instructors: users.filter((u) => u.role === "instructor").length,
      students: users.filter((u) => !u.role || u.role === "student").length,
    }),
    [users]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const role = u.role || "student";
      if (roleFilter !== "all" && role !== roleFilter) return false;
      if (!q) return true;
      return [u.name, u.email, role]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q));
    });
  }, [users, search, roleFilter]);

  const getSwalTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    return {
      background: isDark ? "#0f172a" : "#ffffff",
      color: isDark ? "#f8fafc" : "#0f172a",
    };
  };

  const handleRoleUpdate = async (user, targetRole) => {
    const theme = getSwalTheme();
    const label = targetRole === "admin" ? "Admin" : "Instructor";

    const confirm = await Swal.fire({
      ...theme,
      icon: "question",
      title: `Promote to ${label}?`,
      text: `${user.name || user.email} will gain ${label} permissions.`,
      showCancelButton: true,
      confirmButtonColor: targetRole === "admin" ? "#10b981" : "#0284c7",
      confirmButtonText: `Yes, make ${label}`,
    });

    if (!confirm.isConfirmed) return;

    setUpdatingId(`${user._id}-${targetRole}`);
    try {
      const { data } = await axiosSecure.patch(
        `/users/${targetRole}/${user._id}`
      );
      if (data?.acknowledged || data?.modifiedCount > 0) {
        await refetch();
        Swal.fire({
          ...theme,
          icon: "success",
          title: `${user.name || "User"} is now ${label}!`,
          timer: 1500,
          showConfirmButton: false,
        });
      }
    } catch {
      Swal.fire({
        ...theme,
        icon: "error",
        title: "Role update failed",
        text: "Please try again in a moment.",
        confirmButtonColor: "#10b981",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <Helmet>
        <title>Capture Academy | Manage Users</title>
      </Helmet>

      {/* Header */}
      <div>
        <span className="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
          Admin Console
        </span>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Manage Users
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Assign instructor or admin privileges across Capture Academy accounts.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total Users", value: stats.total, icon: FiUsers, color: "bg-slate-500/10 text-slate-700 dark:text-slate-300" },
          { label: "Admins", value: stats.admins, icon: FiShield, color: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
          { label: "Instructors", value: stats.instructors, icon: FiAward, color: "bg-sky-500/10 text-sky-600 dark:text-sky-400" },
          { label: "Students", value: stats.students, icon: FiUser, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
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

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-slate-200/80 p-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="relative w-full sm:max-w-xs">
            <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or email..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["all", "admin", "instructor", "student"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRoleFilter(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  roleFilter === tab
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
              <div key={row} className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <FiAlertCircle className="h-8 w-8 text-rose-500" />
            <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              Failed to load users.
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
        ) : filtered.length === 0 ? (
          <div className="px-6 py-16 text-center text-sm text-slate-500 dark:text-slate-400">
            No users match your current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5 text-right">Permissions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filtered.map((user, index) => {
                  const role = user.role || "student";
                  const badgeStyle = ROLE_STYLES[role] || ROLE_STYLES.student;
                  const isUpdatingInstructor = updatingId === `${user._id}-instructor`;
                  const isUpdatingAdmin = updatingId === `${user._id}-admin`;

                  return (
                    <tr
                      key={user._id || index}
                      className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-5 py-4 font-medium text-slate-400 dark:text-slate-500">
                        {String(index + 1).padStart(2, "0")}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                            {(user.name || user.email || "U").charAt(0).toUpperCase()}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-900 dark:text-white">
                              {user.name || "Unnamed User"}
                            </p>
                            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${badgeStyle}`}
                        >
                          {role}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            disabled={role === "instructor" || Boolean(updatingId)}
                            onClick={() => handleRoleUpdate(user, "instructor")}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-sky-600 dark:hover:text-white"
                          >
                            <FiAward className="h-3.5 w-3.5" />
                            {isUpdatingInstructor ? "Saving..." : "Make Instructor"}
                          </button>
                          <button
                            type="button"
                            disabled={role === "admin" || Boolean(updatingId)}
                            onClick={() => handleRoleUpdate(user, "admin")}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
                          >
                            <FiShield className="h-3.5 w-3.5" />
                            {isUpdatingAdmin ? "Saving..." : "Make Admin"}
                          </button>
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

export default ManageUser;