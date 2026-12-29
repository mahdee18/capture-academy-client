import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FiSearch,
  FiUsers,
  FiUser,
  FiCheck,
  FiBookOpen,
  FiAlertCircle,
  FiRefreshCw,
  FiShoppingBag,
} from "react-icons/fi";
import useData from "../../Hooks/useData";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import useAuth from "../../Hooks/useAuth";
import useAdmin from "../../Hooks/useAdmin";
import useInstructor from "../../Hooks/useInstructor";
import SectionTitle from "../../components/SectionTitle";

const AllClasses = () => {
  const [data = [], isLoading, refetch, isError] = useData();
  const [axiosSecure] = useAxiosSecure();
  const { user } = useAuth();
  const [isAdmin] = useAdmin();
  const [isInstructor] = useInstructor();
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [selectingId, setSelectingId] = useState(null);

  const isPrivilegedRole = Boolean(user && (isAdmin || isInstructor));

  const approvedClasses = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = Array.isArray(data)
      ? data.filter((item) => item.class_status === "approved")
      : [];

    if (onlyAvailable) {
      list = list.filter((item) => Number(item.available_seats) > 0);
    }

    if (q) {
      list = list.filter((item) =>
        [item.class_name, item.instructor_name]
          .filter(Boolean)
          .some((val) => String(val).toLowerCase().includes(q))
      );
    }

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "seats-desc") {
      list = [...list].sort(
        (a, b) => Number(b.available_seats) - Number(a.available_seats)
      );
    }

    return list;
  }, [data, search, sortBy, onlyAvailable]);

  const getSwalTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    return {
      background: isDark ? "#0f172a" : "#ffffff",
      color: isDark ? "#f8fafc" : "#0f172a",
    };
  };

  const handleSelectClass = async (cls) => {
    const theme = getSwalTheme();

    if (!user?.email) {
      const result = await Swal.fire({
        ...theme,
        icon: "info",
        title: "Sign in required",
        text: "Please log in to select and enroll in classes.",
        showCancelButton: true,
        confirmButtonColor: "#10b981",
        confirmButtonText: "Go to Login",
      });
      if (result.isConfirmed) {
        navigate("/login", { state: { from: location }, replace: true });
      }
      return;
    }

    setSelectingId(cls._id);
    try {
      const payload = {
        userEmail: user.email,
        class_name: cls.class_name,
        class_image: cls.class_image,
        instructor_name: cls.instructor_name,
        price: cls.price,
      };

      const res = await axiosSecure.post("/select-class", payload);
      if (res.data?.insertedId) {
        const result = await Swal.fire({
          ...theme,
          icon: "success",
          title: "Class added!",
          text: `"${cls.class_name}" is now in your selected classes.`,
          showCancelButton: true,
          confirmButtonColor: "#10b981",
          confirmButtonText: "Go to Selected",
          cancelButtonText: "Keep Browsing",
        });
        if (result.isConfirmed) {
          navigate("/dashboard/selected-class");
        }
      }
    } catch {
      Swal.fire({
        ...theme,
        icon: "error",
        title: "Could not select class",
        text: "Please try again in a moment.",
        confirmButtonColor: "#10b981",
      });
    } finally {
      setSelectingId(null);
    }
  };

  return (
    <>
      <Helmet>
        <title>Capture Academy | All Classes</title>
      </Helmet>

      <SectionTitle
        image="https://images.unsplash.com/photo-1646049491787-785165c38b10?auto=format&fit=crop&w=1800&q=80"
        title="Explore All Classes"
        subtitle="Experience the Art of Photography with Our Passionate Mentors"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Filter Toolbar */}
        <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by class name or instructor..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setOnlyAvailable((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                onlyAvailable
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              <FiCheck className={`h-3.5 w-3.5 ${onlyAvailable ? "opacity-100" : "opacity-40"}`} />
              Available only
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort classes"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="seats-desc">Most Seats Left</option>
            </select>

            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {approvedClasses.length} class{approvedClasses.length === 1 ? "" : "es"}
            </span>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="aspect-video w-full animate-pulse bg-slate-200 dark:bg-slate-800" />
                <div className="space-y-3 p-5">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100 dark:bg-slate-800/70" />
                  <div className="h-10 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-white px-6 py-20 text-center dark:border-slate-800 dark:bg-slate-900/70">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <FiAlertCircle className="h-7 w-7" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Failed to load classes
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Please check your connection and try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              <FiRefreshCw className="h-4 w-4" />
              Retry
            </button>
          </div>
        ) : approvedClasses.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-white px-6 py-20 text-center dark:border-slate-800 dark:bg-slate-900/70">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FiBookOpen className="h-7 w-7" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              No matching classes found
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try adjusting your search or clearing the filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {approvedClasses.map((item) => {
              const seats = Number(item.available_seats) || 0;
              const isFull = seats <= 0;
              const disabled = isFull || isPrivilegedRole || selectingId === item._id;

              return (
                <article
                  key={item._id}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 ${
                    isFull
                      ? "border-rose-200/80 bg-rose-50/40 dark:border-rose-500/30 dark:bg-rose-950/20"
                      : "border-slate-200/80 bg-white hover:-translate-y-1.5 hover:border-emerald-400/60 hover:shadow-xl hover:shadow-emerald-500/10 dark:border-slate-800 dark:bg-slate-900/85 dark:hover:border-emerald-500/40"
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                    {item.class_image ? (
                      <img
                        src={item.class_image}
                        alt={item.class_name || "Class thumbnail"}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover object-center transition-transform duration-500 ${
                          isFull ? "grayscale-[35%]" : "group-hover:scale-105"
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-400">
                        <FiBookOpen className="h-8 w-8" />
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                    />

                    <span className="absolute right-3 top-3 rounded-full bg-emerald-600/95 px-3.5 py-1 text-xs font-bold text-white shadow-md backdrop-blur-sm">
                      ${Number(item.price || 0).toFixed(2)}
                    </span>

                    <span
                      className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md ${
                        isFull
                          ? "bg-rose-600/90 text-white"
                          : "bg-slate-950/70 text-white"
                      }`}
                    >
                      <FiUsers className="h-3.5 w-3.5" />
                      {isFull ? "Sold Out" : `${seats} seats left`}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="line-clamp-1 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                        {item.class_name}
                      </h3>
                      <p className="mt-2 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <FiUser className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="truncate">{item.instructor_name}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => handleSelectClass(item)}
                      className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                        disabled
                          ? "cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                          : "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20 hover:bg-emerald-500"
                      }`}
                    >
                      {selectingId === item._id ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                          Adding...
                        </>
                      ) : isFull ? (
                        "Class Full"
                      ) : isPrivilegedRole ? (
                        isAdmin ? "Admin View Only" : "Instructor View Only"
                      ) : (
                        <>
                          <FiShoppingBag className="h-4 w-4" />
                          Select Class
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
};

export default AllClasses;