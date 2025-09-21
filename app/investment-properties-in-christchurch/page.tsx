import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BenefitsInvestment from "@/components/footer-pages/BenifitsInvestment";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";

export default function OffThePlanPropertiesPage() {
  return (
    <div>
      <Navbar />
      <Banner 
        title="A New Standard of Living"
        heading="Christchurch Investment Property"
      />
      <BoldVision
        heading="Invest Smart: Christchurch's Most Promising Properties Await"
        text="Investing in a Christchurch Investment Property offers a unique blend of excitement and security. Picture the vibrant city, with its dynamic culture and stunning landscapes, as the backdrop to your financial growth. Owning a piece of Christchurch means you’re not just buying property; you’re securing a stake in a thriving, resilient community that values sustainability. Each investment property features high-quality finishes and eco-friendly designs, aligning with modern responsible living. The prospect of steady rental income and potential capital appreciation fuels your dreams, making every decision feel like a step towards a prosperous future."
      />
      <Properties />
      <ContactUs />
      <BenefitsInvestment />
      <FAQ />
      <GetInTouch />
      <Footer />
    </div>
  );
}
