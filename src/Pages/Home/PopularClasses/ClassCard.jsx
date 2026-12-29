import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Fade } from "react-awesome-reveal";
import { FiArrowRight, FiUsers, FiUser, FiBookOpen } from "react-icons/fi";
import useData from "../../../Hooks/useData";

const ClassCard = ({ limit }) => {
  const [rawData = []] = useData();

  const approvedData = useMemo(() => {
    const list = Array.isArray(rawData)
      ? rawData.filter((item) => item.class_status === "approved")
      : [];
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [rawData, limit]);

  if (approvedData.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="aspect-video w-full animate-pulse bg-slate-200 dark:bg-slate-800" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-10 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <Fade direction="up" triggerOnce>
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {approvedData.map((item) => {
          const seats = Number(item.available_seats) || 0;
          const isFull = seats <= 0;

          return (
            <article
              key={item._id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/60 hover:shadow-xl hover:shadow-emerald-500/10 dark:border-slate-800 dark:bg-slate-900/85 dark:hover:border-emerald-500/40"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                {item.class_image ? (
                  <img
                    src={item.class_image}
                    alt={item.class_name || "Photography class"}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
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

                {/* Price pill */}
                <span className="absolute right-3 top-3 rounded-full bg-emerald-600/95 px-3.5 py-1 text-xs font-bold text-white shadow-md backdrop-blur-sm">
                  ${Number(item.price || 0).toFixed(2)}
                </span>

                {/* Seats pill */}
                <span
                  className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md ${
                    isFull
                      ? "bg-rose-500/90 text-white"
                      : "bg-slate-950/70 text-white"
                  }`}
                >
                  <FiUsers className="h-3.5 w-3.5" />
                  {isFull ? "Class Full" : `${seats} seats left`}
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

                <Link
                  to="/allclasses"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  {isFull ? "View Details" : "Select This Class"}
                  <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </Fade>
  );
};

export default ClassCard;