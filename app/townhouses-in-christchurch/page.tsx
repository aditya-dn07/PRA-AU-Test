import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BenefitsTownhouses from "@/components/footer-pages/BenifitsTownhouses";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import LivingInCC from "@/components/footer-pages/LivingInCC";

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
      <LivingInCC 
        smallHeading="LIVING IN CHRISTCHURCH"
        mainHeading="Where Culture Meets Community"
        bodyText="Situated amongst lush green spaces and bustling cafes, Christchurch townhouses offer a harmonious blend of urban convenience and natural beauty. Tree-lined streets and well-maintained parks provide a serene backdrop to a thriving community filled with boutique shops, gourmet cafes, and cultural hotspots. Whether you’re seeking peace in nearby parks or exploring vibrant local markets, Christchurch’s neighbourhoods provide a welcoming atmosphere for all, making it an ideal place to call home. With modern designs, premium amenities, and prime locations, our Christchurch Townhouses for Sale are perfect for those looking to embrace the best of city living."
        imageSrc="/footer/livingincc/townhouse.webp"
        imageAlt="Christchurch landscape"
      />
      <BenefitsTownhouses />
      <FAQ page="townhouse" />
      <GetInTouch />
      <Footer />
    </div>
  );
}
