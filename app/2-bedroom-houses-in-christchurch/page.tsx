import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import Benefits2Bedroom from "@/components/footer-pages/Benifit2Bedroom";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import LivingInCC from "@/components/footer-pages/LivingInCC";

export default function OffThePlanPropertiesPage() {
  return (
    <div>
      <Navbar />
      <Banner 
        title="A New Standard of Living"
        heading="2 Bedroom Houses In Christchurch"
      />
      <BoldVision
        heading="Modern Comfort and Premium Build with Our 2-Bedroom Houses"
        text="Explore the charm of 2-Bedroom Houses for Sale in Christchurch, where sunlight brightens every space and its natural light creates a warm, inviting atmosphere. These homes feature spacious, airy layouts that balance comfort and convenience. Enjoy private, thoughtfully designed spaces perfect for relaxation. Inside, modern aesthetics meet practical design with high-quality finishes and thorough details. Ideal for both serene living and stylish entertaining, these houses offer a superior living experience for contemporary lifestyles."
      />
      <Properties />
      <ContactUs />
      <LivingInCC 
        smallHeading="LIVING IN CHRISTCHURCH"
        mainHeading="Find Your Sanctuary: Welcome to Vibrant Living"
        bodyText="Step into our delightful 2-Bedroom Townhouses for Sale in Christchurch, a city brimming with warmth and character. Located in a vibrant and friendly area, this home offers a wonderful mix of comfort and accessibility. Experience roomy, bright interiors that are perfect for unwinding or entertaining friends. With premium finishes and minimal upkeep, you can enjoy the luxury and convenience of your new residence. The lively neighbourhood enhances your daily life, with friendly faces and local amenities just a short walk away. Enjoy the best of both worlds—a peaceful retreat in a bustling city, making every day in Christchurch a joyful one."
      />
      <Benefits2Bedroom />
      <FAQ page="2-bedroom" />
      <GetInTouch />
      <Footer />
    </div>
  );
}
