import { getFooterSettings } from "@/lib/footer-settings";
import FooterContent from "./FooterContent";

async function Footer() {
  console.log("[Footer Server Component] Fetching footer settings from Sanity...");
  const footerData = await getFooterSettings();
  console.log("[Footer Server Component] Footer settings fetched successfully:", footerData);

  return <FooterContent footerData={footerData} />;
}

export default Footer;
