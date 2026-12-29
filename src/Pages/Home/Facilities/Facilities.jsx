import { Fade } from "react-awesome-reveal";
import { FiCamera, FiAward, FiMonitor, FiClock } from "react-icons/fi";

const FEATURES = [
  {
    title: "Photographic Diversity",
    description:
      "Explore portrait, macro, landscape, editorial, and commercial tracks tailored to your creative eye.",
    icon: FiCamera,
    accent: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Expert Instructors",
    description:
      "Gain practical feedback from working professionals and seasoned leaders across the industry.",
    icon: FiAward,
    accent: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  },
  {
    title: "Interactive Learning",
    description:
      "Progress faster with hands-on assignments, curated presets, and guided critique sessions.",
    icon: FiMonitor,
    accent: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
  {
    title: "Flexible Schedule",
    description:
      "Learn at your own pace on desktop or mobile with lifetime access to enrolled workshops.",
    icon: FiClock,
    accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
];

const Facilities = () => {
  return (
    <section className="py-16 sm:py-24">
      <Fade direction="up" triggerOnce>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Why Capture Academy
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Cutting-Edge Learning Experience
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Immerse yourself in creativity and flexibility designed for modern photographers.
          </p>
        </div>
      </Fade>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ title, description, icon: Icon, accent }, idx) => (
          <Fade key={title} direction="up" delay={idx * 70} triggerOnce>
            <div className="group h-full rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/60 hover:shadow-xl hover:shadow-emerald-500/10 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-emerald-500/40">
              <div
                className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${accent}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </div>
          </Fade>
        ))}
      </div>
    </section>
  );
};

export default Facilities;