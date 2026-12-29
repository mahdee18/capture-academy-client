import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiLayers,
  FiPlusSquare,
  FiBookOpen,
  FiBookmark,
  FiShoppingBag,
  FiCreditCard,
  FiMenu,
  FiX,
  FiShield,
  FiAward,
  FiUser,
} from "react-icons/fi";
import Navbar from "../shared/Navbar/Navbar";
import Footer from "../shared/Footer/Footer";
import useAuth from "../Hooks/useAuth";
import useAdmin from "../Hooks/useAdmin";
import useInstructor from "../Hooks/useInstructor";

const Dashboard = () => {
  const { user } = useAuth();
  const [isAdmin, isAdminLoading] = useAdmin();
  const [isInstructor, isInstructorLoading] = useInstructor();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const location = useLocation();

  const roleLoading = Boolean(user?.email) && (isAdminLoading || isInstructorLoading);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    setImgError(false);
  }, [user?.photoURL]);

  const roleConfig = isAdmin
    ? {
        label: "Admin",
        icon: FiShield,
        badgeClass:
          "bg-amber-500/15 text-amber-700 ring-amber-500/30 dark:text-amber-300",
        links: [
          { label: "Manage Classes", to: "/dashboard/manage-class", icon: FiLayers },
          { label: "Manage Users", to: "/dashboard/manage-user", icon: FiUsers },
        ],
      }
    : isInstructor
      ? {
          label: "Instructor",
          icon: FiAward,
          badgeClass:
            "bg-sky-500/15 text-sky-700 ring-sky-500/30 dark:text-sky-300",
          links: [
            { label: "Add a Class", to: "/dashboard/add-class", icon: FiPlusSquare },
            { label: "My Classes", to: "/dashboard/my-class", icon: FiBookOpen },
          ],
        }
      : {
          label: "Student",
          icon: FiUser,
          badgeClass:
            "bg-emerald-500/15 text-emerald-700 ring-emerald-500/30 dark:text-emerald-300",
          links: [
            {
              label: "Enrolled Classes",
              to: "/dashboard/enrolled-class",
              icon: FiBookmark,
            },
            {
              label: "Selected Classes",
              to: "/dashboard/selected-class",
              icon: FiShoppingBag,
            },
            {
              label: "Payment History",
              to: "/dashboard/payment-history",
              icon: FiCreditCard,
            },
          ],
        };

  const RoleIcon = roleConfig.icon;
  const userInitial = (user?.displayName || user?.email || "U")
    .trim()
    .charAt(0)
    .toUpperCase();

  const navLinkClass = ({ isActive }) =>
    `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white"
    }`;

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* User Profile Card */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-emerald-50/60 p-5 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-emerald-500/15 blur-2xl"
        />
        <div className="relative flex flex-col items-center text-center">
          <div className="relative">
            {user?.photoURL && !imgError ? (
              <img
                src={user.photoURL}
                alt={user?.displayName || "Profile"}
                onError={() => setImgError(true)}
                className="h-20 w-20 rounded-2xl object-cover shadow-md ring-2 ring-emerald-500/30"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-2xl font-bold text-white shadow-md">
                {userInitial}
              </div>
            )}
            <span
              title="Active"
              className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900"
            />
          </div>

          <h3 className="mt-3.5 max-w-full truncate text-base font-bold text-slate-900 dark:text-white">
            {user?.displayName || "Capture Learner"}
          </h3>
          <p className="mt-0.5 max-w-full truncate text-xs text-slate-500 dark:text-slate-400">
            {user?.email}
          </p>

          {roleLoading ? (
            <div className="mt-3 h-6 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
          ) : (
            <span
              className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${roleConfig.badgeClass}`}
            >
              <RoleIcon className="h-3.5 w-3.5" />
              {roleConfig.label} Portal
            </span>
          )}
        </div>
      </div>

      {/* Workspace Navigation */}
      <div className="mt-6 flex-1 space-y-6">
        <div>
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Workspace
          </p>
          {roleLoading ? (
            <div className="space-y-2 px-1">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-10 w-full animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800"
                />
              ))}
            </div>
          ) : (
            <ul className="space-y-1">
              {roleConfig.links.map(({ label, to, icon: Icon }) => (
                <li key={to}>
                  <NavLink to={to} className={navLinkClass}>
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    <span>{label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-slate-200/80 pt-5 dark:border-slate-800">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            General
          </p>
          <ul className="space-y-1">
            <li>
              <NavLink to="/" end className={navLinkClass}>
                <FiHome className="h-[18px] w-[18px] shrink-0" />
                <span>Back to Home</span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />

      {/* Mobile Workspace Bar */}
      <div className="sticky top-16 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85 lg:hidden">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open dashboard menu"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <FiMenu className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          Menu
        </button>

        {!roleLoading && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${roleConfig.badgeClass}`}
          >
            <RoleIcon className="h-3.5 w-3.5" />
            {roleConfig.label}
          </span>
        )}
      </div>

      {/* Main Dashboard Grid */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        {/* Desktop Sidebar */}
        <aside className="hidden w-72 shrink-0 border-r border-slate-200/80 bg-white/70 p-5 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/40 lg:sticky lg:top-[72px] lg:block lg:h-[calc(100vh-72px)] lg:overflow-y-auto">
          <SidebarContent />
        </aside>

        {/* Mobile Drawer Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm transition-opacity"
            />
            <aside className="fixed inset-y-0 left-0 z-10 flex w-[290px] max-w-[85vw] flex-col border-r border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                  Dashboard Menu
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close dashboard menu"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <SidebarContent />
              </div>
            </aside>
          </div>
        )}

        {/* Active Dashboard View */}
        <main className="relative min-w-0 flex-1 overflow-x-clip px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 -z-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-[110px]"
          />
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;