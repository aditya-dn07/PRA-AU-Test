import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BenefitsProperties from "@/components/footer-pages/BenifitsProperties";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";

export default function OffThePlanPropertiesPage() {
  return (
    <div>
      <Navbar />
      <Banner 
        title="A New Standard of Living"
        heading="Properties for Sale in Christchurch"
      />
      <BoldVision
        heading="Discover Your Dream Home in Christchurch: Where Modern Comfort Meets Luxurious Living"
        text="Our Properties in Christchurch offer a unique blend of modern living and natural beauty. Located between the breathtaking Southern Alps and the pristine coastline, these homes provide serene views and vibrant community atmosphere in a premium location. PRA Developments seamlessly combines contemporary amenities with elements of local heritage, catering to a range of tastes with diverse architectural styles and budget-friendly options. This mix makes owning a home in Christchurch particularly rewarding, whether you’re a first-time buyer or an experienced homeowner."
      />
      <Properties />
      <ContactUs />
      <BenefitsProperties />
      <FAQ />
      <GetInTouch />
      <Footer />
    </div>
  );
}
