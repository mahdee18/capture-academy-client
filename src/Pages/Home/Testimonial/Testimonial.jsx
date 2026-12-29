import { Fade } from "react-awesome-reveal";
import { FiStar } from "react-icons/fi";

const TESTIMONIALS = [
  {
    name: "Anne Marie",
    role: "Portrait Student",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1758598304384-1f678eabdd4f?auto=format&fit=crop&w=256&q=80",
    quote:
      "Capture Academy completely transformed how I work with natural and studio light. The instructors are deeply knowledgeable and generous with feedback.",
  },
  {
    name: "John Doe",
    role: "Landscape Photographer",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=256&q=80",
    quote:
      "Every lesson is structured, practical, and easy to follow. The supportive mentor community helped me book my very first paid client shoots.",
  },
  {
    name: "Annabeth Watson",
    role: "Editorial Creator",
    rating: 4,
    avatar:
      "https://images.unsplash.com/photo-1780396700817-2ec700591808?auto=format&fit=crop&w=256&q=80",
    quote:
      "This platform exceeded my expectations in every way. Clear editing breakdowns and real creative challenges made learning feel effortless.",
  },
];

const Testimonial = () => {
  return (
    <section className="py-16 sm:py-24">
      <Fade direction="up" triggerOnce>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Student Stories
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            What Our Students Say
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Real feedback from creators who leveled up their photography with us.
          </p>
        </div>
      </Fade>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS.map(({ name, role, rating, avatar, quote }, idx) => (
          <Fade key={name} direction="up" delay={idx * 80} triggerOnce>
            <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/75">
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label={`${rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar
                      key={i}
                      className={`h-4 w-4 ${
                        i < rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-300 dark:text-slate-700"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  “{quote}”
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <img
                  src={avatar}
                  alt={name}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-emerald-500/20"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {role}
                  </p>
                </div>
              </div>
            </blockquote>
          </Fade>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;