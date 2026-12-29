import { Link } from "react-router-dom";
import { FiMail, FiHeadphones, FiUserPlus, FiArrowUpRight } from "react-icons/fi";

const CTA_ITEMS = [
  {
    title: "Explore Classes",
    description: "Find the ideal track and pricing for your creative goals.",
    to: "/allclasses",
    icon: FiMail,
  },
  {
    title: "Meet Our Mentors",
    description: "Not sure where to start? Discover our expert instructors.",
    to: "/instructor",
    icon: FiHeadphones,
  },
  {
    title: "Join Today",
    description: "Create your account and start building your portfolio.",
    to: "/register",
    icon: FiUserPlus,
  },
];

const CallToAction = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 dark:from-emerald-900 dark:via-emerald-800 dark:to-teal-900">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
        {CTA_ITEMS.map(({ title, description, to, icon: Icon }) => (
          <Link
            key={title}
            to={to}
            className="group flex flex-col justify-between gap-4 p-8 text-white transition-colors duration-200 hover:bg-black/10 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </span>
              <FiArrowUpRight className="h-5 w-5 text-white/70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                {title}
              </h3>
              <p className="mt-1.5 text-sm text-emerald-50/90">{description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CallToAction;