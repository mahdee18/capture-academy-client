import { useEffect, useMemo, useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FiLock,
  FiAlertCircle,
  FiCheckCircle,
  FiCopy,
  FiCheck,
  FiArrowRight,
} from "react-icons/fi";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import useAuth from "../../../Hooks/useAuth";

const CheckOut = ({ price, items }) => {
  const { _id, class_name, class_image, instructor_name } = items;
  const stripe = useStripe();
  const elements = useElements();
  const queryClient = useQueryClient();
  const [axiosSecure] = useAxiosSecure();
  const { user } = useAuth();

  const [cardError, setCardError] = useState("");
  const [intentError, setIntentError] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false
  );

  // Sync Stripe CardElement text colors live when toggling dark mode
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  // Create payment intent whenever price changes
  useEffect(() => {
    if (!price || price <= 0) return;
    let active = true;
    setIntentError("");
    setClientSecret("");

    axiosSecure
      .post("/create-payment-intent", { price })
      .then((res) => {
        if (!active) return;
        if (res.data?.clientSecret) {
          setClientSecret(res.data.clientSecret);
        } else {
          setIntentError("Unable to initialize payment gateway.");
        }
      })
      .catch(() => {
        if (active) {
          setIntentError("Could not connect to payment server. Please refresh and retry.");
        }
      });

    return () => {
      active = false;
    };
  }, [axiosSecure, price]);

  const cardOptions = useMemo(
    () => ({
      hidePostalCode: true,
      style: {
        base: {
          fontSize: "15px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          color: isDark ? "#f8fafc" : "#0f172a",
          iconColor: "#10b981",
          "::placeholder": {
            color: isDark ? "#64748b" : "#94a3b8",
          },
        },
        invalid: {
          color: "#e11d48",
          iconColor: "#e11d48",
        },
      },
    }),
    [isDark]
  );

  const handleCopy = async () => {
    if (!transactionId) return;
    try {
      await navigator.clipboard.writeText(transactionId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements || !clientSecret) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    setCardError("");
    setProcessing(true);

    try {
      const { error: pmError } = await stripe.createPaymentMethod({
        type: "card",
        card,
      });

      if (pmError) {
        setCardError(pmError.message || "Invalid card details.");
        return;
      }

      const { paymentIntent, error: confirmError } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card,
            billing_details: {
              email: user?.email || "unknown",
              name: user?.displayName || "anonymous",
            },
          },
        });

      if (confirmError) {
        setCardError(confirmError.message || "Payment confirmation failed.");
        return;
      }

      if (paymentIntent?.status === "succeeded") {
        const txId = paymentIntent.id;
        setTransactionId(txId);

        const payment = {
          email: user?.email,
          transectionId: txId,
          price,
          data: new Date().toISOString(),
          className: class_name,
          classId: _id,
          InstructorName: instructor_name,
          image: class_image,
        };

        const res = await axiosSecure.post("/paymenthistory", payment);
        if (res.data?.insertedId) {
          queryClient.invalidateQueries({ queryKey: ["enrolled-classes"] });
          queryClient.invalidateQueries({ queryKey: ["selectClass"] });

          Swal.fire({
            title: "Payment Successful!",
            text: "You are now enrolled in this class.",
            icon: "success",
            confirmButtonColor: "#10b981",
            background: isDark ? "#0f172a" : "#ffffff",
            color: isDark ? "#f8fafc" : "#0f172a",
          });
        }
      }
    } catch {
      setCardError("Payment could not be completed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (transactionId) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-200/80 bg-white p-8 text-center shadow-sm dark:border-emerald-500/30 dark:bg-slate-900/80">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <FiCheckCircle className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">
          Enrollment Confirmed
        </h2>
        <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
          Your payment of <span className="font-semibold text-slate-900 dark:text-white">${price.toFixed(2)}</span> for {class_name} is complete.
        </p>

        <button
          type="button"
          onClick={handleCopy}
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 font-mono text-xs text-slate-700 transition hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
        >
          <span className="max-w-[220px] truncate">{transactionId}</span>
          {copied ? (
            <FiCheck className="h-4 w-4 text-emerald-500" />
          ) : (
            <FiCopy className="h-4 w-4 text-slate-400" />
          )}
        </button>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/dashboard/enrolled-class"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            Go to Enrolled Classes
            <FiArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/dashboard/payment-history"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            View Receipt
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-8">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Card Details
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          <FiLock className="h-3.5 w-3.5" />
          SSL Secured
        </span>
      </div>

      {intentError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
        >
          <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{intentError}</span>
        </div>
      )}

      {cardError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
        >
          <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{cardError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Credit or Debit Card
          </label>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950">
            <CardElement
              options={cardOptions}
              onChange={(e) => setCardError(e.error ? e.error.message : "")}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!stripe || !clientSecret || processing}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {processing ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Processing payment...
            </>
          ) : !clientSecret && !intentError ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Preparing checkout...
            </>
          ) : (
            <>
              <FiLock className="h-4 w-4" />
              Pay ${price.toFixed(2)} Now
            </>
          )}
        </button>

        <p className="text-center text-xs text-slate-400 dark:text-slate-500">
          By completing this purchase, you receive instant access inside your Student Dashboard.
        </p>
      </form>
    </div>
  );
};

export default CheckOut;