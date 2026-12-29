import { useState } from "react";
import { Fade } from "react-awesome-reveal";
import { FiMail, FiArrowRight } from "react-icons/fi";
import Swal from "sweetalert2";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://capture-academy-server-eta.vercel.app";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    const isDark = document.documentElement.classList.contains("dark");
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE_URL}/news-letter-email`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();

      if (data?.acknowledged) {
        setEmail("");
        Swal.fire({
          title: "Subscribed!",
          text: "Welcome to Capture Academy updates. Check your inbox soon.",
          icon: "success",
          confirmButtonColor: "#10b981",
          background: isDark ? "#0f172a" : "#ffffff",
          color: isDark ? "#f8fafc" : "#0f172a",
        });
      }
    } catch {
      Swal.fire({
        title: "Something went wrong",
        text: "Could not complete your subscription. Please try again.",
        icon: "error",
        confirmButtonColor: "#10b981",
        background: isDark ? "#0f172a" : "#ffffff",
        color: isDark ? "#f8fafc" : "#0f172a",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="pb-20 pt-4">
      <Fade direction="up" triggerOnce>
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 px-6 py-12 shadow-2xl sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl"
          />

          <div className="relative max-w-xl">
            <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Weekly Inspiration
            </span>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Get fresh workshops & lighting guides right in your inbox.
            </h3>
            <p className="mt-2.5 text-sm text-slate-300 sm:text-base">
              No spam—just curated photography tips, new class drops, and mentor notes.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="relative mt-8 flex w-full flex-col gap-3 sm:flex-row lg:mt-0 lg:max-w-md"
          >
            <div className="relative flex-1">
              <FiMail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full rounded-full border border-white/15 bg-white/10 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-400 backdrop-blur-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Subscribe"}
              {!submitting && <FiArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>
      </Fade>
    </section>
  );
};

export default NewsLetter;