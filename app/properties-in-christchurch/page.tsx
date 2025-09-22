import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BenefitsProperties from "@/components/footer-pages/BenifitsProperties";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import LivingInCC from "@/components/footer-pages/LivingInCC";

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
      <LivingInCC 
        smallHeading="LIVING IN CHRISTCHURCH"
        mainHeading="Discover the Pulse of the Community"
        bodyText="Situated on the east coast of New Zealand's South Island, our Christchurch Properties for Sale invites you to embrace a vibrant and dynamic lifestyle in premium locations. Imagine living in a neighbourhood alive with energy, where charming cafes, unique boutiques, and inspiring art galleries line the streets, creating a strong sense of culture and community. Picture yourself strolling through serene parks, a focus on sustainability, diving into lively markets, and enjoying the excitement of local festivals. With welcoming locals and endless activities for both relaxation and adventure, Christchurch is a place where you can truly feel at home."
        imageSrc="/footer/livingincc/townhouse.webp"
        imageAlt="Christchurch landscape"
      />
      <BenefitsProperties />
      <FAQ page="properties" />
      <GetInTouch />
      <Footer />
    </div>
  );
}
