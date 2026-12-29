import { Helmet } from "react-helmet";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Link, useLocation } from "react-router-dom";
import { FiArrowLeft, FiBookOpen, FiShield, FiUser } from "react-icons/fi";
import CheckOut from "./CheckOut";

const stripePromise = loadStripe(import.meta.env.VITE_PAYMENT_GATEWAY_PK);

const Payment = () => {
  const location = useLocation();
  const stateValue = location.state;
  const cartPrice = Number.parseFloat(stateValue?.price);

  if (!stateValue || Number.isNaN(cartPrice) || cartPrice <= 0) {
    return (
      <section className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <Helmet>
          <title>Capture Academy | Checkout</title>
        </Helmet>
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <FiBookOpen className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
          No class selected for checkout
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Please pick a class from your selected list to complete payment.
        </p>
        <Link
          to="/dashboard/selected-class"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to Selected Classes
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <Helmet>
        <title>Capture Academy | Secure Checkout</title>
      </Helmet>

      <div>
        <Link
          to="/dashboard/selected-class"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to selected classes
        </Link>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Complete Your Enrollment
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Fast, encrypted card checkout powered by Stripe.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Order Summary */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Order Summary
          </p>

          <div className="mt-4 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
            {stateValue.class_image ? (
              <img
                src={stateValue.class_image}
                alt={stateValue.class_name}
                className="aspect-video w-full object-cover"
              />
            ) : (
              <div className="flex aspect-video w-full items-center justify-center text-slate-400">
                <FiBookOpen className="h-8 w-8" />
              </div>
            )}
          </div>

          <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
            {stateValue.class_name}
          </h2>
          <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <FiUser className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            {stateValue.instructor_name}
          </p>

          <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span>Course price</span>
              <span>${cartPrice.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span>Platform fee</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">Free</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-white">
              <span>Total due</span>
              <span>${cartPrice.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-500 dark:bg-slate-950/70 dark:text-slate-400">
            <FiShield className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>Your payment details are encrypted and never stored on our servers.</span>
          </div>
        </div>

        {/* Stripe Form */}
        <div className="lg:col-span-7">
          <Elements stripe={stripePromise}>
            <CheckOut price={cartPrice} items={stateValue} />
          </Elements>
        </div>
      </div>
    </section>
  );
};

export default Payment;