import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiStar,
  FiMessageSquare,
  FiAward,
  FiBookOpen,
  FiArrowRight,
  FiX,
} from "react-icons/fi";
import SectionTitle from "../../components/SectionTitle";
import TestimonialCard from "../../components/TestimonialCard/TestimonialCard";
import { TESTIMONIALS } from "../../data/testimonials";

const Testimonials = () => {
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");

  const courses = useMemo(
    () => Array.from(new Set(TESTIMONIALS.map((t) => t.course))).sort(),
    []
  );

  const stats = useMemo(() => {
    const total = TESTIMONIALS.length;
    const avg = (
      TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0) / total
    ).toFixed(1);
    const fiveStars = TESTIMONIALS.filter((t) => t.rating === 5).length;
    return { total, avg, fiveStars, coursesCount: courses.length };
  }, [courses.length]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TESTIMONIALS.filter((t) => {
      if (ratingFilter !== "all" && t.rating !== Number(ratingFilter)) {
        return false;
      }
      if (courseFilter !== "all" && t.course !== courseFilter) {
        return false;
      }
      if (!q) return true;
      return [t.name, t.role, t.course, t.quote].some((val) =>
        val.toLowerCase().includes(q)
      );
    });
  }, [search, ratingFilter, courseFilter]);

  const hasActiveFilters =
    Boolean(search.trim()) || ratingFilter !== "all" || courseFilter !== "all";

  const clearFilters = () => {
    setSearch("");
    setRatingFilter("all");
    setCourseFilter("all");
  };

  return (
    <>
      <Helmet>
        <title>Capture Academy | Student Testimonials</title>
      </Helmet>

      <SectionTitle
        image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1800&q=80"
        title="Student Testimonials"
        subtitle="Discover how photographers worldwide transformed their craft with Capture Academy"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* KPI Summary Strip */}
        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Average Rating",
              value: `${stats.avg} / 5`,
              icon: FiStar,
              color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
            },
            {
              label: "Total Reviews",
              value: stats.total,
              icon: FiMessageSquare,
              color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
            },
            {
              label: "5-Star Stories",
              value: stats.fiveStars,
              icon: FiAward,
              color: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
            },
            {
              label: "Courses Covered",
              value: stats.coursesCount,
              icon: FiBookOpen,
              color: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
            },
          ].map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {label}
                </p>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${color}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-slate-50 sm:text-3xl">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Search & Filter Bar */}
        <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student, course, or keyword..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50 dark:focus:bg-slate-950"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {[
              { key: "all", label: "All Ratings" },
              { key: "5", label: "5 Stars" },
              { key: "4", label: "4 Stars" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setRatingFilter(tab.key)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  ratingFilter === tab.key
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}

            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              aria-label="Filter by course"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="all">All Courses</option>
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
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
              {filtered.length} review{filtered.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>

        {/* 3 x 9 Testimonials Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center dark:border-slate-800 dark:bg-slate-900">
            <FiMessageSquare className="h-10 w-10 text-emerald-500" />
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-50">
              No matching testimonials
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Try adjusting your search or clearing the active filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              <FiX className="h-4 w-4" />
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-8 text-center text-white shadow-xl sm:p-12">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Ready to write your own success story?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            Join thousands of photographers mastering light, composition, and editing with expert mentors.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/allclasses"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Explore All Classes
              <FiArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;