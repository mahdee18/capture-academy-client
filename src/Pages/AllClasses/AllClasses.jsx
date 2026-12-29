import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import {
  FiSearch,
  FiUsers,
  FiCheck,
  FiBookOpen,
  FiAlertCircle,
  FiRefreshCw,
  FiShoppingBag,
  FiX,
} from "react-icons/fi";
import useData from "../../Hooks/useData";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import useAuth from "../../Hooks/useAuth";
import useAdmin from "../../Hooks/useAdmin";
import useInstructor from "../../Hooks/useInstructor";
import SectionTitle from "../../components/SectionTitle";
import {
  buildMediaMaps,
  getEnrolledCount,
  resolveClassPhoto,
  resolveInstructorPhoto,
} from "../../utils/modernMedia";

const ClassThumbnail = ({ src, alt, isFull }) => {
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
      className={`h-full w-full object-cover object-center transition-transform duration-500 ease-out ${
        isFull ? "grayscale-[35%]" : "group-hover:scale-105"
      }`}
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

const AllClasses = () => {
  const [data = [], isLoading, refetch, isError, error] = useData();
  const [axiosSecure] = useAxiosSecure();
  const queryClient = useQueryClient();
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
  const hasActiveFilters = Boolean(search.trim() || onlyAvailable || sortBy !== "default");

  // Built from full unfiltered dataset so search/sort never swaps or repeats photos
  const mediaMaps = useMemo(() => buildMediaMaps(data), [data]);

  const clearFilters = () => {
    setSearch("");
    setSortBy("default");
    setOnlyAvailable(false);
  };

  const approvedClasses = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = Array.isArray(data)
      ? data.filter(
          (item) =>
            String(item?.class_status || "").trim().toLowerCase() === "approved"
        )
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
    } else if (sortBy === "popular") {
      list = [...list].sort((a, b) => getEnrolledCount(b) - getEnrolledCount(a));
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

  const handleSelectClass = async (cls, resolvedImage) => {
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
        class_image: resolvedImage,
        instructor_name: cls.instructor_name,
        price: cls.price,
      };

      const res = await axiosSecure.post("/select-class", payload);
      if (res.data?.insertedId) {
        queryClient.invalidateQueries({ queryKey: ["selectClass"] });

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
        <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by class name or instructor..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50 dark:focus:bg-slate-950"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setOnlyAvailable((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                onlyAvailable
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              }`}
            >
              <FiCheck
                className={`h-3.5 w-3.5 ${onlyAvailable ? "opacity-100" : "opacity-40"}`}
              />
              Available only
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort classes"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="default">Sort: Featured</option>
              <option value="popular">Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="seats-desc">Most Seats Left</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-500 transition hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
              >
                <FiX className="h-3.5 w-3.5" />
                Clear
              </button>
            )}

            <span className="text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-400">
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
        ) : isError ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-white px-6 py-20 text-center dark:border-rose-500/30 dark:bg-slate-900">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
              <FiAlertCircle className="h-7 w-7" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-50">
              Failed to load classes
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-400">
              {error?.message || "Please check your connection and try again."}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              <FiRefreshCw className="h-4 w-4" />
              Retry
            </button>
          </div>
        ) : approvedClasses.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center dark:border-slate-800 dark:bg-slate-900">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
              <FiBookOpen className="h-7 w-7" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-50">
              No matching classes found
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Try adjusting your search or clearing the active filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                <FiX className="h-4 w-4" />
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {approvedClasses.map((item, idx) => {
              const seats = Number(item.available_seats) || 0;
              const enrolled = getEnrolledCount(item);
              const isFull = seats <= 0;
              const isLow = seats > 0 && seats <= 5;
              const disabled = isFull || isPrivilegedRole || selectingId === item._id;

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
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 dark:bg-slate-900 ${
                    isFull
                      ? "border-rose-200 dark:border-rose-500/40"
                      : "border-slate-200 hover:-translate-y-1.5 hover:border-emerald-400 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-800 dark:hover:border-emerald-500/60 dark:hover:shadow-black/40"
                  }`}
                >
                  {/* Cover Media */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <ClassThumbnail
                      src={coverPhoto}
                      alt={item.class_name || "Class thumbnail"}
                      isFull={isFull}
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

                    <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div className="flex items-center justify-between text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <FiUsers className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          {enrolled.toLocaleString()} students
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {isFull ? "Waitlist only" : `${seats} available`}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => handleSelectClass(item, coverPhoto)}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                          disabled
                            ? "cursor-not-allowed bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                            : "bg-slate-900 text-white hover:bg-emerald-600 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                        }`}
                      >
                        {selectingId === item._id ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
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