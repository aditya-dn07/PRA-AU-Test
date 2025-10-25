import Hero from "../components/homepage/Hero";
import Welcome from "../components/homepage/Welcome";
import AboutUs from "../components/homepage/AboutUs";
import Highlights from "../components/homepage/Highlights";
import WhyChooseUs from "../components/homepage/WhyChooseUs";
import Neighborhood from "../components/homepage/Neighborhood";
import CostValueInterest from "../components/homepage/CostValueInterest";
import Properties from "../components/homepage/Properties";
import FeaturedProperties from "../components/homepage/FeaturedProperties";
import ContactUs from "../components/homepage/ContactUs";
import Marquee from "../components/homepage/Marquee";
import Testimonials from "../components/Testimonials";
import LatestBlogs from "../components/homepage/LatestBlogs";
import FAQ from "../components/FAQ";
import GetInTouch from "../components/homepage/GetInTouch";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="sentient-light">
      <Hero />
      <Welcome />
      <CostValueInterest />
      <Properties />
      <FeaturedProperties />
      <ContactUs />
      <Neighborhood />
      <WhyChooseUs />
      <Marquee />
      <Highlights />
      <AboutUs />
      <Testimonials />
      <LatestBlogs />
      <FAQ />
      <GetInTouch />
      <Footer />
    </div>
  );
}
