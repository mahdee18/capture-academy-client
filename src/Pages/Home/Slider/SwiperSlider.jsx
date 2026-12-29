import { Link } from "react-router-dom";
import { Autoplay, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { FiArrowRight, FiCamera, FiUsers, FiStar } from "react-icons/fi";

const SLIDES = [
  {
    badge: "Portrait Studio",
    title: "The Art of Portrait Photography",
    accent: "Portrait",
    subtitle:
      "Master studio lighting, direction, and natural expression to craft unforgettable human stories.",
    image:
      "https://images.unsplash.com/photo-1646049491787-785165c38b10?auto=format&fit=crop&w=1200&q=80",
    alt: "Camera on tripod inside a modern portrait photography studio",
    stat: "4.9/5 Student Rating",
  },
  {
    badge: "Macro Mastery",
    title: "The Art of Macro Photography",
    accent: "Macro",
    subtitle:
      "Discover breathtaking textures, droplets, and intricate details hidden inside the miniature world.",
    image:
      "https://images.unsplash.com/photo-1471879832106-c7ab9e0cee23?auto=format&fit=crop&w=1200&q=80",
    alt: "Crystal clear water droplet resting on a green leaf in macro focus",
    stat: "120+ Practical Lessons",
  },
  {
    badge: "Outdoor Expedition",
    title: "The Art of Landscape Photography",
    accent: "Landscape",
    subtitle:
      "Capture sweeping horizons, golden-hour drama, and serene natural light with confidence.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    alt: "Sun rays breaking dramatically over rugged mountain peaks",
    stat: "Live Field Critiques",
  },
  {
    badge: "Editorial Craft",
    title: "The Art of Still Life Photography",
    accent: "Still Life",
    subtitle:
      "Transform everyday objects into rich editorial compositions through mood, shadow, and balance.",
    image:
      "https://images.unsplash.com/photo-1751817888126-418b8bfc0f70?auto=format&fit=crop&w=1200&q=80",
    alt: "Moody vintage still life setup with teapot, books, and glasses",
    stat: "Portfolio-Ready Projects",
  },
];

const SwiperSlider = () => {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-white via-slate-50 to-slate-100/70 dark:border-slate-800/80 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[130px] dark:bg-emerald-500/15"
      />

      <Swiper
        className="hero-swiper"
        grabCursor
        loop
        speed={700}
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{ clickable: true }}
      >
        {SLIDES.map((slide, idx) => (
          <SwiperSlide key={slide.badge}>
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:min-h-[620px] lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-14">
              {/* Left Copy */}
              <div className="order-2 space-y-6 lg:order-1 lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <FiCamera className="h-3.5 w-3.5" />
                  {slide.badge}
                </span>

                <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[54px]">
                  {slide.title.split(slide.accent).map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
                          {slide.accent}
                        </span>
                      )}
                    </span>
                  ))}
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                  {slide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    to="/allclasses"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-emerald-600/35"
                  >
                    Explore Classes
                    <FiArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/instructor"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-sm transition-all duration-200 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
                  >
                    Meet Mentors
                  </Link>
                </div>

                {/* Trust Strip */}
                <div className="flex flex-wrap items-center gap-6 border-t border-slate-200/80 pt-6 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <FiStar className="h-4 w-4 text-amber-500" />
                    {slide.stat}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiUsers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    10,000+ Active Creators
                  </span>
                </div>
              </div>

              {/* Right Visual Frame */}
              <div className="order-1 lg:order-2 lg:col-span-6">
                <div className="relative mx-auto max-w-xl">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-transparent blur-2xl"
                  />
                  <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-2 shadow-2xl shadow-slate-900/10 dark:border-slate-700/70 dark:bg-slate-900/90 dark:shadow-black/40">
                    <div className="overflow-hidden rounded-[1.35rem]">
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default SwiperSlider;