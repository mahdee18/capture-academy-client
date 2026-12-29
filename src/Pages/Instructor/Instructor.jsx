import { Helmet } from "react-helmet";
import InstructorCards from "../Home/PopularInstructor/InstructorCards";
import SectionTitle from "../../components/SectionTitle";

const Instructor = () => {
  return (
    <>
      <Helmet>
        <title>Capture Academy | Expert Instructors</title>
      </Helmet>

      <SectionTitle
        image="https://images.unsplash.com/photo-1570993492859-376b5c3f00da?auto=format&fit=crop&w=1800&q=80"
        title="Meet Our Expert Instructors"
        subtitle="Experience the Art of Photography with Our Passionate Mentors"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <InstructorCards />
      </section>
    </>
  );
};

export default Instructor;