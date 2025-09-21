import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BenefitsTownhouses from "@/components/footer-pages/BenifitsTownhouses";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";

export default function OffThePlanPropertiesPage() {
  return (
    <div>
      <Navbar />
      <Banner 
        title="A New Standard of Living"
        heading="Townhouses for Sale in Christchurch"
      />
      <BoldVision
        heading="Experience Modern Living and Premium Build with PRA Townhouses in Christchurch"
        text="Experience the elegance of our Townhouses for Sale in Christchurch. Each townhouse is carefully crafted, combining sleek design with high-quality finishes and low maintenance features to create a perfect living space. Whether you’re a first time buyer, starting a family, looking to downsize, or seeking a great investment, these townhouses are ideal. Explore a new way of living in Christchurch, where modern living meets premium build. See for yourself  why these townhouses are the perfect place to call home."
      />
      <Properties />
      <ContactUs />
      <BenefitsTownhouses />
      <FAQ />
      <GetInTouch />
      <Footer />
    </div>
  );
}
