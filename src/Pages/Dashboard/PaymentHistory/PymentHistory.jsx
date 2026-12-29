import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import {
  FiCreditCard,
  FiDollarSign,
  FiCheckCircle,
  FiSearch,
  FiCopy,
  FiCheck,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";
import useEnrolledClasses from "../../../Hooks/useEnrolledClasses";

const PymentHistory = () => {
  const { data: history = [], isLoading, isError, refetch } = useEnrolledClasses();
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return history;
    return history.filter((item) =>
      [item.className, item.email, item.transectionId, item.data]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q))
    );
  }, [history, search]);

  const totalPaid = useMemo(
    () => history.reduce((sum, item) => sum + (Number(item.price) || 0), 0),
    [history]
  );

  const handleCopy = async (id) => {
    if (!id) return;
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API blocked
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <Helmet>
        <title>Capture Academy | Payment History</title>
      </Helmet>

      {/* Header */}
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          Billing & Receipts
        </span>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Payment History
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Review completed transactions and copy receipt IDs anytime.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Transactions
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FiCreditCard className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {isLoading ? "—" : history.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Paid
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
              <FiDollarSign className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {isLoading ? "—" : `$${totalPaid.toFixed(2)}`}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Status
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FiCheckCircle className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-xl font-bold text-emerald-600 dark:text-emerald-400">
            All Paid
          </p>
        </div>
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
              placeholder="Search class or transaction ID..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900"
            />
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {filtered.length} receipt{filtered.length === 1 ? "" : "s"}
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 p-4 dark:border-slate-800"
              >
                <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-1/5 animate-pulse rounded bg-slate-100 dark:bg-slate-800/70" />
                <div className="h-6 w-28 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <FiAlertCircle className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              Failed to load payment history
            </h3>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              <FiRefreshCw className="h-4 w-4" />
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FiCreditCard className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
              {search ? "No matching transactions" : "No payments recorded yet"}
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Your completed class payments and receipts will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-5 py-3.5">Class Name</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Email</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Transaction ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filtered.map((item, index) => {
                  const txId = item.transectionId;
                  const isCopied = copiedId === txId;
                  return (
                    <tr
                      key={item._id || txId || index}
                      className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-5 py-4 font-medium text-slate-400 dark:text-slate-500">
                        {String(index + 1).padStart(2, "0")}
                      </td>
                      <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                        {item.className}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          ${Number(item.price || 0).toFixed(2)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-500 dark:text-slate-400">
                        {item.email}
                      </td>
                      <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                        {item.data || "—"}
                      </td>
                      <td className="px-5 py-4">
                        {txId ? (
                          <button
                            type="button"
                            onClick={() => handleCopy(txId)}
                            title="Copy transaction ID"
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400"
                          >
                            <span className="max-w-[160px] truncate">{txId}</span>
                            {isCopied ? (
                              <FiCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            ) : (
                              <FiCopy className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            )}
                          </button>
                        ) : (
                          "—"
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
    </section>
  );
};

export default PymentHistory;