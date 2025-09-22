import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BenefitsInvestment from "@/components/footer-pages/BenifitsInvestment";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import LivingInCC from "@/components/footer-pages/LivingInCC";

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
      <LivingInCC 
        smallHeading="LIVING IN CHRISTCHURCH"
        mainHeading="Where Urban Charm Meets Natural Beauty"
        bodyText="Christchurch offers an unparalleled lifestyle for residents and investors alike. The city’s vibrant culture, modern amenities, and idyllic landscapes create a unique blend that captivates all who visit. Investment Properties in Christchurch is more than just owning real estate; it’s about securing a piece of thriving, scenic paradise in a premium location. Christchurch’s revitalised central city, with its contemporary architecture and dynamic culture, features homes with high-quality finishes and sustainable designs that align with eco-friendly values. With its lush parks, stunning coastline, and dynamic urban environment, Christchurch presents the perfect backdrop for profitable investment opportunities and a premium life."
        imageSrc="/footer/livingincc/investment.webp"
        imageAlt="Christchurch landscape"
      />
      <BenefitsInvestment />
      <FAQ page="investment" />
      <GetInTouch />
      <Footer />
    </div>
  );
}
