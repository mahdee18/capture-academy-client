import { Helmet } from "react-helmet";
import PopularClasses from "../PopularClasses/PopularClasses";
import PopularInstructor from "../PopularInstructor/PopularInstructor";
import About from "../AboutUs/About";
import Testimonial from "../Testimonial/Testimonial";
import SwiperSlider from "../Slider/SwiperSlider";
import Facilities from "../Facilities/Facilities";
import CallToAction from "../CallToAction/CallToAction";
import ParralaxBanner from "../ParralaxBanner/ParralaxBanner";
import NewsLetter from "../Newsletter/NewsLetter";

const Home = () => {
  return (
    <div className="overflow-x-clip">
      <Helmet>
        <title>Capture Academy | Master Photography</title>
      </Helmet>

      <SwiperSlider />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PopularClasses />
      </div>

      <ParralaxBanner />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PopularInstructor />
        <Facilities />
      </div>

      <About />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Testimonial />
        <NewsLetter />
      </div>

      <CallToAction />
    </div>
  );
};

export default Home;