import { Fade } from "react-awesome-reveal";
import { Link } from "react-router-dom";
import { FiZap, FiArrowRight, FiCheckCircle } from "react-icons/fi";

const HIGHLIGHTS = [
  "Project-based curriculum reviewed by senior mentors",
  "Dedicated feedback for every lighting & editing stage",
  "Recognized completion certificates for your portfolio",
];

const About = () => {
  return (
    <section className="border-y border-slate-200/70 bg-white py-16 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image Column */}
          <Fade direction="left" triggerOnce>
            <div className="relative pb-10 sm:pb-8">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 shadow-2xl shadow-slate-900/10 dark:border-slate-700/70 dark:shadow-black/40">
                <img
                  src="https://images.unsplash.com/photo-1620206299258-ac415ce0f7d3?auto=format&fit=crop&w=1200&q=80"
                  alt="Creative workshop session at Capture Academy"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
              </div>

              {/* Floating Stat Card */}
              <div className="absolute bottom-0 left-4 right-4 sm:left-6 sm:right-auto sm:w-80">
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-xl backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-900/95">
                  <span className="bg-gradient-to-br from-emerald-600 to-teal-500 bg-clip-text text-4xl font-extrabold text-transparent dark:from-emerald-400 dark:to-teal-300">
                    99%
                  </span>
                  <p className="text-sm font-medium leading-snug text-slate-700 dark:text-slate-200">
                    Student satisfaction & portfolio completion rate
                  </p>
                </div>
              </div>
            </div>
          </Fade>

          {/* Copy Column */}
          <Fade direction="right" triggerOnce>
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <FiZap className="h-6 w-6" />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                About Us
              </p>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                Build a standout creative career with us.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                Capture Academy nurtures creative minds and empowers aspiring photographers. Our seasoned instructors and structured curriculum give you the clarity and tools to turn your artistic vision into professional work.
              </p>

              <ul className="mt-6 space-y-3">
                {HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/allclasses"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                Explore Programs
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
};

export default About;