import { useState } from "react";
import { Helmet } from "react-helmet";
import { useForm } from "react-hook-form";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle,
  FiChevronDown,
  FiCopy,
  FiCheck,
  FiUser,
  FiMessageSquare,
} from "react-icons/fi";
import SectionTitle from "../../components/SectionTitle";

const FAQS = [
  {
    question: "Do I need a professional camera to join?",
    answer:
      "Not at all. Many beginners start with an entry-level DSLR, mirrorless body, or even a modern smartphone. Our instructors focus on light, framing, and storytelling first.",
  },
  {
    question: "How long do I have access to enrolled classes?",
    answer:
      "Once enrolled, you have lifetime access to all class recordings, lighting diagrams, and downloadable editing presets inside your Student Dashboard.",
  },
  {
    question: "How can I apply to become an instructor?",
    answer:
      "Select 'Become an Instructor' in the form and share a link to your portfolio. Our curation team reviews applications within 2 business days.",
  },
  {
    question: "Is checkout secure and do you send receipts?",
    answer:
      "Yes—every payment is processed through encrypted Stripe checkout, and your itemized receipt with Transaction ID is saved automatically in Payment History.",
  },
];

const Contact = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      topic: "Course Inquiry",
    },
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const messageValue = watch("message") || "";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("info@captureacademy.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      // Simulate request delay (plug in your backend POST /contact or EmailJS here later)
      await new Promise((resolve) => setTimeout(resolve, 750));
      setSubmittedData({
        name: data.name.trim(),
        email: data.email.trim(),
        topic: data.topic,
      });
      reset({ topic: "Course Inquiry" });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50 dark:focus:bg-slate-950";

  return (
    <>
      <Helmet>
        <title>Capture Academy | Contact Us</title>
      </Helmet>

      <SectionTitle
        image="https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?auto=format&fit=crop&w=1800&q=80"
        title="Get in Touch"
        subtitle="Questions about workshops, mentorship, or studio partnerships? We'd love to hear from you."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Quick Channel Cards */}
        <div className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Email Card */}
          <div className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/50">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                <FiMail className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-50">
                Email the Studio
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                For course recommendations, billing, or collaborations.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
              <a
                href="mailto:info@captureacademy.com"
                className="truncate text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                info@captureacademy.com
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {copiedEmail ? (
                  <FiCheck className="h-4 w-4 text-emerald-500" />
                ) : (
                  <FiCopy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Phone Card */}
          <div className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/50">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-500/15 dark:text-teal-400">
                <FiPhone className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-50">
                Call Admissions
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Speak directly with a student advisor during studio hours.
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
              <a
                href="tel:+15551234567"
                className="text-sm font-semibold tabular-nums text-slate-900 hover:text-emerald-600 dark:text-slate-100 dark:hover:text-emerald-400"
              >
                +1 (555) 123-4567
              </a>
            </div>
          </div>

          {/* Campus Card */}
          <div className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/50">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
                <FiMapPin className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-50">
                Visit Campus
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Stop by our Astoria studio for live open-house workshops.
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                123 Main Street, Astoria Springs, NY
              </p>
            </div>
          </div>
        </div>

        {/* Main Split Layout: Info & FAQ + Form */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Studio Info + FAQ */}
          <div className="space-y-6 lg:col-span-5">
            {/* Hours Card */}
            <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-6 text-white shadow-xl sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Typically replies within 24 hrs
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-tight">
                  Studio Hours
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="inline-flex items-center gap-2">
                      <FiClock className="h-4 w-4 text-emerald-400" />
                      Mon – Fri
                    </span>
                    <span className="font-semibold text-white">9:00 AM – 6:00 PM</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="inline-flex items-center gap-2">
                      <FiClock className="h-4 w-4 text-emerald-400" />
                      Saturday
                    </span>
                    <span className="font-semibold text-white">10:00 AM – 4:00 PM</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2">
                      <FiClock className="h-4 w-4 text-emerald-400" />
                      Sunday
                    </span>
                    <span className="font-semibold text-slate-400">Closed</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Quick Answers
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-50">
                Frequently Asked Questions
              </h3>

              <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-slate-900 transition hover:text-emerald-600 dark:text-slate-100 dark:hover:text-emerald-400"
                      >
                        <span>{faq.question}</span>
                        <FiChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-emerald-500" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-all duration-200 ease-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:p-10">
              {submittedData ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <FiCheckCircle className="h-8 w-8" />
                  </span>
                  <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                    Message received, {submittedData.name}!
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Thanks for reaching out about{" "}
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {submittedData.topic}
                    </span>
                    . Our team will reply to{" "}
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {submittedData.email}
                    </span>{" "}
                    within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      <FiMessageSquare className="h-3.5 w-3.5" />
                      Send a Message
                    </span>
                    <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
                      How can we help you?
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                      Fill out the form below and a mentor or advisor will respond shortly.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                          Full name
                        </label>
                        <div className="relative">
                          <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <input
                            id="contact-name"
                            type="text"
                            placeholder="Alex Morgan"
                            {...register("name", { required: "Please enter your name" })}
                            className={`${inputClass} pl-10`}
                          />
                        </div>
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                          Email address
                        </label>
                        <div className="relative">
                          <FiMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <input
                            id="contact-email"
                            type="email"
                            placeholder="you@example.com"
                            {...register("email", {
                              required: "Email is required",
                              pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Enter a valid email address",
                              },
                            })}
                            className={`${inputClass} pl-10`}
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        {...register("topic")}
                        className={inputClass}
                      >
                        <option value="Course Inquiry">Course Inquiry</option>
                        <option value="Become an Instructor">Become an Instructor</option>
                        <option value="Technical Support">Technical Support</option>
                        <option value="Billing & Payments">Billing &amp; Payments</option>
                        <option value="Studio Partnerships">Studio Partnerships</option>
                      </select>
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label
                          htmlFor="contact-message"
                          className="text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                          Message
                        </label>
                        <span className="text-xs tabular-nums text-slate-400">
                          {messageValue.length} / 1000
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        rows={6}
                        maxLength={1000}
                        placeholder="Tell us about your photography goals or question..."
                        {...register("message", {
                          required: "Please write a brief message",
                          minLength: {
                            value: 10,
                            message: "Message should be at least 10 characters",
                          },
                        })}
                        className={`${inputClass} resize-none`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                          Sending message...
                        </>
                      ) : (
                        <>
                          <FiSend className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;