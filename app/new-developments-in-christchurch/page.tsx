import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BenefitsNewDevelopments from "@/components/footer-pages/BenifitsNewDevelopments";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import LivingInCC from "@/components/footer-pages/LivingInCC";

export default function OffThePlanPropertiesPage() {
  return (
    <div>
      <Navbar />
      <Banner 
        title="A New Standard of Living"
        heading="New Developments in Christchurch"
      />
      <BoldVision
        heading="Discover Modern Living and Premium Designs with Christchurch's New Developments for Sale"
        text="Discover Modern Living and Premium Designs with Christchurch's New Developments for Sale Looking for New Developments in Christchurch? Look no further! PRA Developments brings you a fresh take on modern living with our latest projects. Our collection highlights sleek designs and practical features, offering a new standard for comfortable, eco-friendly living. From stylish townhouses to contemporary homes, every property is built with high-quality finishes and a focus on sustainability. So, whether you are starting a family, investing, or simply looking for a new place to call home, our Christchurch developments offer the perfect blend of community and modern convenience. Discover how PRA Developments can upgrade your lifestyle today!"
      />
      <Properties />
      <ContactUs />
      <LivingInCC 
        smallHeading="LIVING IN CHRISTCHURCH"
        mainHeading="Discover the Beat of Community Living"
        bodyText="Immerse yourself in the beauty of our exceptional Christchurch New Developments for Sale. Picture yourself surrounded by breathtaking rolling hills, sandy beaches, and lush green parks every day. Our properties offer more than just a home—they offer a connection to a vibrant, welcoming community where people from all walks of life come together. Experience a warm, welcoming atmosphere that celebrates both tradition and contemporary style, where you’ll feel right at home in a neighbourhood where everyone brings their own story. Find not just a home, but a place where you truly belong."
        imageSrc="/footer/livingincc/newdevelopment.webp"
        imageAlt="Christchurch landscape"
      />
      <BenefitsNewDevelopments />
      <FAQ page="new-developments" />
      <GetInTouch />
      <Footer />
    </div>
  );
}
