import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import Benefits from "@/components/footer-pages/Benifits";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";

export default function OffThePlanPropertiesPage() {
  return (
    <div>
      <Navbar />
      <Banner 
        title="A New Standard of Living"
        heading="Off the Plan Properties for Sale in Christchurch"
      />
      <BoldVision
        heading="Building Blocks for Your Dream Home - Explore Off the Plan Properties in Christchurch"
        text="Do you want to find your perfect home before it's even built? Then you are at the right place. PRA Developments provides you with a wide range of options and a seamless buying process, making sure your property buying experience is as smooth as possible. Buying Off the Plan Properties for Sale in Christchurch means to purchase a property that has not been built yet. This can be beneficial for both potential home buyers and property investors, as it is more affordable and flexible than buying existing properties.You can secure your home at a price before it rises, while giving yourself the opportunity to continue saving."
      />
      <Properties />
      <ContactUs />
      <Benefits />
      <FAQ page="off-the-plan" />
      <GetInTouch />
      <Footer />
    </div>
  );
}
