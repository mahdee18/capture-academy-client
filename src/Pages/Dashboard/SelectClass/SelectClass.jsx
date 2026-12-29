import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FiShoppingBag,
  FiDollarSign,
  FiTrash2,
  FiCreditCard,
  FiBookOpen,
  FiArrowRight,
} from "react-icons/fi";
import useSelectedClass from "../../../Hooks/useSelectedClass";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const SelectClass = () => {
  const [rawSelected = [], refetch] = useSelectedClass();
  const [axiosSecure] = useAxiosSecure();
  const [deletingId, setDeletingId] = useState(null);

  const selectClass = useMemo(
    () => (Array.isArray(rawSelected) ? rawSelected : []),
    [rawSelected]
  );

  const totalDue = useMemo(
    () => selectClass.reduce((sum, item) => sum + (Number(item.price) || 0), 0),
    [selectClass]
  );

  const getSwalTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    return {
      background: isDark ? "#0f172a" : "#ffffff",
      color: isDark ? "#f8fafc" : "#0f172a",
    };
  };

  const handleDelete = async (item) => {
    const theme = getSwalTheme();
    const confirm = await Swal.fire({
      ...theme,
      title: "Remove selected class?",
      text: `"${item.class_name}" will be removed from your cart.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, remove it",
    });

    if (!confirm.isConfirmed) return;

    setDeletingId(item._id);
    try {
      const { data } = await axiosSecure.delete(`/select-class/${item._id}`);
      if (data?.deletedCount > 0) {
        await refetch();
        Swal.fire({
          ...theme,
          icon: "success",
          title: "Removed",
          text: "The class has been removed from your list.",
          timer: 1400,
          showConfirmButton: false,
        });
      }
    } catch {
      Swal.fire({
        ...theme,
        icon: "error",
        title: "Delete failed",
        text: "Could not remove this class. Please try again.",
        confirmButtonColor: "#10b981",
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <Helmet>
        <title>Capture Academy | Selected Classes</title>
      </Helmet>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Enrollment Cart
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            My Selected Classes
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Review your saved classes and proceed to checkout whenever you&apos;re ready.
          </p>
        </div>

        <Link
          to="/allclasses"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
        >
          Browse More Classes
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Selected Classes
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FiShoppingBag className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {selectClass.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Amount Due
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <FiDollarSign className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            ${totalDue.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Table Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        {selectClass.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FiShoppingBag className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              Your cart is empty
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Explore our catalog and select a photography class to get started.
            </p>
            <Link
              to="/allclasses"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Explore Classes
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-5 py-3.5">Class</th>
                  <th className="px-5 py-3.5">Instructor</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {selectClass.map((item, index) => (
                  <tr
                    key={item._id || index}
                    className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-4 font-medium text-slate-400 dark:text-slate-500">
                      {String(index + 1).padStart(2, "0")}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3.5">
                        <div className="h-14 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200/70 dark:bg-slate-800 dark:ring-slate-700/70">
                          {item.class_image ? (
                            <img
                              src={item.class_image}
                              alt={item.class_name || "Selected class"}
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
                          {item.class_name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                      {item.instructor_name}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        ${Number(item.price || 0).toFixed(2)}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2.5">
                        <Link
                          to="/dashboard/payment"
                          state={item}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-500"
                        >
                          <FiCreditCard className="h-3.5 w-3.5" />
                          Pay Now
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          disabled={deletingId === item._id}
                          aria-label={`Remove ${item.class_name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-600 dark:hover:text-white"
                        >
                          {deletingId === item._id ? (
                            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                          ) : (
                            <FiTrash2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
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

export default SelectClass;