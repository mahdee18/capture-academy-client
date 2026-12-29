import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white text-slate-600 transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <img
              src="https://clipartcraft.com/images/transparent-ca-logo-1.png"
              alt="Capture Academy logo"
              className="h-10 w-10 object-contain"
            />
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Capture{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                Academy
              </span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed">
            Empowering aspiring photographers through mentorship, hands-on workshops, and modern visual craft.
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Platform */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
            Platform
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/allclasses" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
                All Classes
              </Link>
            </li>
            <li>
              <Link to="/instructor" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
                Instructors
              </Link>
            </li>
            <li>
              <Link to="/testimonials" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
                Testimonials
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>123 Main Street, Astoria Springs, NY, USA</span>
            </li>
            <li className="flex items-center gap-2.5">
              <FiPhone className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <a href="tel:+15551234567" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                +1 (555) 123-4567
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FiMail className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <a href="mailto:info@captureacademy.com" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                info@captureacademy.com
              </a>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
            Legal
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/login" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
                Student Login
              </Link>
            </li>
            <li>
              <Link to="/register" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
                Create Account
              </Link>
            </li>
            <li className="cursor-default text-slate-500">Privacy Policy</li>
            <li className="cursor-default text-slate-500">Terms of Service</li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-slate-200/80 bg-slate-50 dark:border-slate-800/80 dark:bg-slate-900/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} Capture Academy. All rights reserved.</p>
          <p>Built with React, Tailwind CSS &amp; TanStack Query</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;