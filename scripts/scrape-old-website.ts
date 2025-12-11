/**
 * Script to scrape content from old website and extract structured data
 * 
 * Usage:
 *   tsx scripts/scrape-old-website.ts <url> <slug>
 * 
 * Example:
 *   tsx scripts/scrape-old-website.ts http://103.96.117.130/~pradevelopments/townhouses-in-christchurch/ townhouses-in-christchurch
 */

import * as cheerio from "cheerio";

interface ScrapedData {
  slug: string;
  bannerSection?: {
    title?: string;
    heading?: string;
  };
  boldVisionSection?: {
    heading?: string;
    text?: string;
  };
  livingInCCSection?: {
    smallHeading?: string;
    mainHeading?: string;
    bodyText?: string;
    imageSrc?: string;
    imageAlt?: string;
  };
  whyBuySection?: {
    heading?: string;
    subHeading?: string;
    introText?: string;
    cards?: Array<{
      title: string;
      description: string;
      imageSrc?: string;
      imageAlt?: string;
    }>;
  };
  faqSection?: {
    customTitle?: string;
    customQuestions?: Array<{
      id: number;
      question: string;
      answer: string;
    }>;
  };
  contactUsSection?: {
    smallHeading?: string;
    heading?: string;
    email?: string;
    phone?: string;
  };
  propertiesSection?: {
    smallHeading?: string;
    mainHeading?: string;
  };
}

async function scrapePage(url: string, slug: string): Promise<ScrapedData> {
  try {
    console.log(`Fetching content from: ${url}`);
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch page: ${response.status} ${response.statusText}`);
    }
    
    const html = await response.text();
    const $ = cheerio.load(html);
    
    const data: ScrapedData = { slug };
    
    // Extract Banner Section
    // Looking for h1 or main heading in banner
    const bannerHeading = $("h1").first().text().trim() || 
                         $(".banner h1").text().trim() ||
                         $("section:first h1").text().trim();
    
    const bannerTitle = $("h2").first().text().trim() ||
                       $(".banner h2").text().trim() ||
                       $("section:first h2").text().trim();
    
    if (bannerHeading || bannerTitle) {
      data.bannerSection = {
        title: bannerTitle || undefined,
        heading: bannerHeading || bannerTitle || undefined,
      };
    }
    
    // Extract Bold Vision Section
    // Looking for "A bold vision" or similar section
    const boldVisionHeading = $('h2:contains("bold vision"), h2:contains("Bold vision"), h2:contains("A New Standard")').first().text().trim();
    const boldVisionText = $('h2:contains("bold vision"), h2:contains("Bold vision")').parent().next("p, div").text().trim() ||
                          $('section:contains("bold vision") p').first().text().trim();
    
    if (boldVisionHeading || boldVisionText) {
      data.boldVisionSection = {
        heading: boldVisionHeading || undefined,
        text: boldVisionText || undefined,
      };
    }
    
    // Extract main content section (usually after banner)
    // Look for the main description paragraph
    const mainContentText = $("main p").first().text().trim() ||
                           $("section p").not(":has(img)").first().text().trim() ||
                           $('p:contains("Experience")').first().text().trim();
    
    if (mainContentText && !data.boldVisionSection?.text) {
      data.boldVisionSection = {
        heading: data.boldVisionSection?.heading || "A New Standard of Living",
        text: mainContentText,
      };
    }
    
    // Extract Living in Christchurch Section
    const livingInCCHeading = $('h2:contains("Living"), h2:contains("Christchurch"), h2:contains("Neighbourhood")').first().text().trim();
    const livingInCCText = $('section:contains("Living") p, section:contains("Christchurch") p').first().text().trim();
    
    if (livingInCCHeading || livingInCCText) {
      data.livingInCCSection = {
        smallHeading: "LIVING IN CHRISTCHURCH",
        mainHeading: livingInCCHeading || "Uncover the Hidden Gems of Our City",
        bodyText: livingInCCText || undefined,
        imageSrc: "/footer/livingincc/townhouse.webp", // Default, can be updated
        imageAlt: "Christchurch landscape",
      };
    }
    
    // Extract Why Buy Section
    const whyBuyHeading = $('h2:contains("Why"), h2:contains("Benefits"), h2:contains("Advantages")').first().text().trim();
    const whyBuyCards: Array<{ title: string; description: string; imageSrc?: string; imageAlt?: string }> = [];
    
    // Try to find cards or list items in why buy section
    $('section:contains("Why"), section:contains("Benefits")').find("h3, h4, .card-title").each((i, el) => {
      const title = $(el).text().trim();
      const description = $(el).next("p").text().trim() || $(el).parent().find("p").first().text().trim();
      if (title && description) {
        whyBuyCards.push({
          title,
          description,
        });
      }
    });
    
    if (whyBuyHeading || whyBuyCards.length > 0) {
      data.whyBuySection = {
        heading: whyBuyHeading || undefined,
        cards: whyBuyCards.length > 0 ? whyBuyCards : undefined,
      };
    }
    
    // Extract FAQ Section
    const faqTitle = $('h2:contains("FAQ"), h2:contains("Frequently"), h2:contains("Questions")').first().text().trim();
    const faqQuestions: Array<{ id: number; question: string; answer: string }> = [];
    
    $('section:contains("FAQ"), .faq, [class*="faq"]').find("h3, h4, dt, .question").each((i, el) => {
      const question = $(el).text().trim();
      const answer = $(el).next("p, dd, .answer").text().trim() || 
                    $(el).parent().find("p").first().text().trim();
      if (question && answer) {
        faqQuestions.push({
          id: i + 1,
          question,
          answer,
        });
      }
    });
    
    if (faqTitle || faqQuestions.length > 0) {
      data.faqSection = {
        customTitle: faqTitle || "Frequently Asked Questions",
        customQuestions: faqQuestions.length > 0 ? faqQuestions : undefined,
      };
    }
    
    // Extract Contact Us Section
    const contactHeading = $('h2:contains("Contact"), h2:contains("Get in touch")').first().text().trim();
    const contactEmail = $('a[href^="mailto:"]').first().attr("href")?.replace("mailto:", "").trim();
    const contactPhone = $('a[href^="tel:"]').first().attr("href")?.replace("tel:", "").trim() ||
                        $('a[href^="tel:"]').first().text().trim();
    
    if (contactHeading || contactEmail || contactPhone) {
      data.contactUsSection = {
        smallHeading: "Contact Us",
        heading: contactHeading || "Contact us today to schedule a viewing",
        email: contactEmail || undefined,
        phone: contactPhone || undefined,
      };
    }
    
    // Extract Properties Section
    const propertiesHeading = $('h2:contains("Properties"), h2:contains("Explore")').first().text().trim();
    if (propertiesHeading) {
      data.propertiesSection = {
        smallHeading: "Properties",
        mainHeading: propertiesHeading,
      };
    }
    
    // If we found a main heading but no banner heading, use it
    if (!data.bannerSection?.heading && bannerHeading) {
      data.bannerSection = {
        ...data.bannerSection,
        heading: bannerHeading,
      };
    }
    
    return data;
  } catch (error) {
    console.error("Error scraping page:", error);
    throw error;
  }
}

// Main execution
async function main() {
  const url = process.argv[2];
  const slug = process.argv[3];
  
  if (!url || !slug) {
    console.error("Usage: tsx scripts/scrape-old-website.ts <url> <slug>");
    console.error("Example: tsx scripts/scrape-old-website.ts http://103.96.117.130/~pradevelopments/townhouses-in-christchurch/ townhouses-in-christchurch");
    process.exit(1);
  }
  
  try {
    const scrapedData = await scrapePage(url, slug);
    console.log("\n=== Scraped Data ===");
    console.log(JSON.stringify(scrapedData, null, 2));
    
    // Save to file for review
    const fs = await import("fs/promises");
    const path = await import("path");
    const outputPath = path.join(process.cwd(), "data", `scraped-${slug}.json`);
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, JSON.stringify(scrapedData, null, 2));
    console.log(`\nScraped data saved to: ${outputPath}`);
  } catch (error) {
    console.error("Scraping failed:", error);
    process.exit(1);
  }
}

main();

