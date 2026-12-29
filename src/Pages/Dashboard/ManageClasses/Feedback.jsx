import { useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { FiArrowLeft, FiSend, FiMessageSquare, FiBookOpen } from "react-icons/fi";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const Feedback = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [axiosSecure] = useAxiosSecure();
  const stateValue = location.state;
  const id = stateValue?._id;

  const [feedback, setFeedback] = useState("");
  const [sending, setSending] = useState(false);

  if (!id) {
    return (
      <section className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <Helmet>
          <title>Capture Academy | Feedback</title>
        </Helmet>
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <FiMessageSquare className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
          No class selected
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Choose a denied class from Manage Classes to send feedback to the instructor.
        </p>
        <Link
          to="/dashboard/manage-class"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to Manage Classes
        </Link>
      </section>
    );
  }

  const handleFeedback = async (event) => {
    event.preventDefault();
    const trimmed = feedback.trim();
    if (!trimmed) return;

    const isDark = document.documentElement.classList.contains("dark");
    const theme = {
      background: isDark ? "#0f172a" : "#ffffff",
      color: isDark ? "#f8fafc" : "#0f172a",
    };

    setSending(true);
    try {
      const { data: result } = await axiosSecure.patch(
        `/insertFeedback/${id}`,
        [trimmed]
      );
      if (result?.modifiedCount > 0 || result?.acknowledged) {
        setFeedback("");
        await Swal.fire({
          ...theme,
          icon: "success",
          title: "Feedback Sent!",
          text: "Your feedback has been delivered to the instructor.",
          confirmButtonColor: "#10b981",
        });
        navigate("/dashboard/manage-class");
      }
    } catch (error) {
      Swal.fire({
        ...theme,
        icon: "error",
        title: "Error",
        text: error?.message || "Could not send feedback. Please try again.",
        confirmButtonColor: "#10b981",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <Helmet>
        <title>Capture Academy | Send Feedback</title>
      </Helmet>

      <div>
        <Link
          to="/dashboard/manage-class"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to manage classes
        </Link>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Send Instructor Feedback
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Explain clearly why this submission was denied and how the instructor can improve it.
        </p>
      </div>

      {/* Selected Class Context */}
      <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <div className="h-16 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
          {stateValue.class_image ? (
            <img
              src={stateValue.class_image}
              alt={stateValue.class_name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-400">
              <FiBookOpen className="h-5 w-5" />
            </div>
          )}
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-base font-bold text-slate-900 dark:text-white">
            {stateValue.class_name}
          </h2>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            By {stateValue.instructor_name} • {stateValue.instructor_email}
          </p>
        </div>
      </div>

      {/* Feedback Form */}
      <form
        onSubmit={handleFeedback}
        className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-8"
      >
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="feedback-message"
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Feedback message
          </label>
          <span className="text-xs text-slate-400">{feedback.length} / 500</span>
        </div>

        <textarea
          id="feedback-message"
          name="feedback"
          rows={6}
          maxLength={500}
          required
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Write constructive feedback on why this class was denied..."
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-900"
        />

        <div className="mt-5 flex justify-end gap-3">
          <Link
            to="/dashboard/manage-class"
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={sending || !feedback.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiSend className="h-4 w-4" />
            {sending ? "Sending..." : "Send Feedback"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default Feedback;