import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BenefitsNewBuild from "@/components/footer-pages/BenifitsNewBuild";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import LivingInCC from "@/components/footer-pages/LivingInCC";

export default function OffThePlanPropertiesPage() {
  return (
    <div>
      <Navbar />
      <Banner 
        title="A New Standard of Living"
        heading="New Build Homes for Sale In Christchurch"
      />
      <BoldVision
        heading="Embrace Luxury Living with Our New Build Homes in Christchurch"
        text="Our New Build Homes in Christchurch offer beautiful homes that perfectly blend modern living with the city’s natural beauty and vibrant community. PRA Developments welcomes new buyers and developers to embrace the charm of this stunning city. Each home, situated in premium locations, offers more than just a place to live – it’s a chance to be part of a rich culture and eco-friendly lifestyle. Whether you’re a first time buyer, starting a family, looking to downsize, or seeking a great investment, our new builds have something for everyone. Come and see yourself why these new builds are a perfect place to call home."
      />
      <Properties />
      <ContactUs />
      <LivingInCC 
        smallHeading="LIVING IN CHRISTCHURCH"
        mainHeading="Where Quality of Life Meets Serenity"
        bodyText="Situated amongst lush green spaces and bustling cafes, Christchurch offers a harmonious blend of urban convenience and natural beauty. Tree-lined streets and well-maintained parks provide a serene backdrop to a thriving community filled with boutique shops, gourmet cafes, and  cultural hotspots. Whether you’re seeking peace in nearby parks or exploring vibrant local markets, Christchurch’s neighbourhood provides a welcoming atmosphere for all, making it an ideal place to live. So come experience the charm of this vibrant city with our Townhouses for Sale in Christchurch."
      />
      <BenefitsNewBuild />
      <FAQ page="new-builds" />
      <GetInTouch />
      <Footer />
    </div>
  );
}
