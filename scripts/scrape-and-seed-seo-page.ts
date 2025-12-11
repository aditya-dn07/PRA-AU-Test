/**
 * Script to scrape content from old website and seed into Sanity SEO and Other Pages
 * This script preserves existing SEO settings and only updates content sections
 * 
 * Usage:
 *   tsx scripts/scrape-and-seed-seo-page.ts <url> <slug>
 * 
 * Example:
 *   tsx scripts/scrape-and-seed-seo-page.ts http://103.96.117.130/~pradevelopments/townhouses-in-christchurch/ townhouses-in-christchurch
 */

import { config } from "dotenv";
import { createClient } from "@sanity/client";
import * as cheerio from "cheerio";

// Load environment variables
config();

// Validate required environment variables
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable");
}

if (!dataset) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_DATASET environment variable");
}

if (!apiToken) {
  throw new Error("Missing SANITY_API_TOKEN environment variable");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

interface ScrapedContent {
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
  getInTouchSection?: {
    heading?: string;
    description?: string;
  };
}

async function scrapePageContent(url: string): Promise<ScrapedContent> {
  try {
    console.log(`\n📥 Fetching content from: ${url}`);
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch page: ${response.status} ${response.statusText}`);
    }
    
    const html = await response.text();
    const $ = cheerio.load(html);
    
    const content: ScrapedContent = {};
    
    // Extract Banner Section
    // Based on the website structure from the search results
    const bannerHeading = $("h1").first().text().trim() || 
                         $('h1:contains("Townhouses")').text().trim() ||
                         $(".banner h1, section:first h1").text().trim();
    
    // Look for "A New Standard of Living" or similar
    const bannerTitle = $('h2:contains("A New Standard"), h2:contains("bold vision"), h2:contains("A bold vision")').first().text().trim() ||
                       $(".banner h2").first().text().trim() ||
                       $('h2:contains("Living")').first().text().trim();
    
    if (bannerHeading || bannerTitle) {
      content.bannerSection = {
        title: "A New Standard of Living", // Always use this title
        heading: (bannerHeading || bannerTitle || "Townhouses for Sale in Christchurch").replace(/%/g, " "),
      };
      console.log(`✓ Found banner: ${content.bannerSection.heading}`);
    }
    
    // Extract Bold Vision Section
    // From the website: "A bold vision" heading and description text
    const boldVisionHeading = $('h2:contains("bold vision"), h2:contains("A bold vision")').first().text().trim() ||
                             $('h2:contains("Experience Modern")').first().text().trim();
    
    // Get the main content text - look for the paragraph after "Experience Modern Living"
    const mainContentText = $('h2:contains("Experience Modern")').next("p").text().trim() ||
                           $('p:contains("Experience the elegance")').text().trim() ||
                           $('p:contains("Each townhouse is carefully crafted")').text().trim() ||
                           $('section:contains("Experience") p').first().text().trim() ||
                           $("main p, article p").not(":has(img)").first().text().trim();
    
    if (boldVisionHeading || mainContentText) {
      content.boldVisionSection = {
        heading: (boldVisionHeading || "A bold vision").replace(/%/g, " "),
        text: mainContentText ? mainContentText.replace(/%/g, " ") : undefined,
      };
      if (mainContentText) {
        console.log(`✓ Found bold vision section: ${mainContentText.substring(0, 60)}...`);
      }
    }
    
    // Extract Living in Christchurch Section
    // Look for "Living in Christchurch" small heading and "Where Culture Meets Community" main heading
    const livingInCCSmallHeading = $('h2:contains("Living in Christchurch"), h3:contains("Living in Christchurch")').first().text().trim() ||
                                  $('*:contains("Living in Christchurch")').filter((i, el) => {
                                    const text = $(el).text().trim();
                                    return text === "Living in Christchurch" || text.includes("Living in Christchurch");
                                  }).first().text().trim();
    
    const livingInCCMainHeading = $('h2:contains("Where Culture Meets Community"), h2:contains("Culture Meets Community")').first().text().trim();
    
    // Get the paragraph text after the main heading
    const livingInCCText = $('h2:contains("Where Culture Meets Community")').next("p").text().trim() ||
                          $('h2:contains("Where Culture Meets Community")').parent().find("p").first().text().trim() ||
                          $('section:contains("Where Culture Meets Community") p').first().text().trim() ||
                          $('p:contains("Situated amongst lush green spaces")').text().trim() ||
                          $('p:contains("Christchurch townhouses offer")').text().trim();
    
    if (livingInCCMainHeading || livingInCCText) {
      content.livingInCCSection = {
        smallHeading: "LIVING IN CHRISTCHURCH", // Always use this small heading
        mainHeading: (livingInCCMainHeading || "Where Culture Meets Community").replace(/%/g, " "),
        bodyText: livingInCCText ? livingInCCText.replace(/%/g, " ") : undefined,
        imageSrc: "/footer/livingincc/townhouse.webp", // Use existing image for Living in CC section
        imageAlt: "Christchurch landscape",
      };
      console.log(`✓ Found living in CC section: ${livingInCCMainHeading || "Living in Christchurch"}`);
    }
    
    // Extract Why Buy Section
    // Main heading: "Why Buy New Townhouses in Christchurch"
    const whyBuyHeading = $('h2:contains("Why Buy"), h2:contains("Why Buy New")').first().text().trim();
    
    // Sub heading: "Where Modern Living Meets Premium Build"
    const whyBuySubHeading = $('h2:contains("Where Modern Living Meets Premium Build")').first().text().trim() ||
                            $('h3:contains("Where Modern Living")').first().text().trim();
    
    // Intro text - paragraph after the sub heading or main heading
    const whyBuyIntroText = $('h2:contains("Where Modern Living Meets Premium Build")').next("p").text().trim() ||
                           $('h2:contains("Why Buy New")').next("p").text().trim() ||
                           $('p:contains("Our Townhouse Christchurch for Sale offers")').text().trim();
    
    const whyBuyCards: Array<{ title: string; description: string; imageSrc?: string; imageAlt?: string }> = [];
    
    // Different images for different Why Buy cards - using existing images from public folder
    const whyBuyCardImages = [
      "/footer/livingincc/townhouse.webp",     // For Prime Location (using townhouse image)
      "/footer/livingincc/newdevelopment.webp", // For Vibrant Community (using newdevelopment image)
      "/footer/livingincc/townhouse.webp",     // For Transport Links (reusing townhouse)
      "/footer/livingincc/newdevelopment.webp", // For Cultural Diversity (reusing newdevelopment)
      "/footer/livingincc/townhouse.webp",     // For Healthcare Access (reusing townhouse)
      "/footer/livingincc/investment.webp",     // For Investment Potential (using investment image)
    ];
    
    let cardImageIndex = 0;
    
    // Look for cards - they have numbers like "01", "02", etc. followed by headings
    // Pattern: Number (01, 02, etc.) followed by h3/h4 with title, then description
    $('section:contains("Why Buy"), section:contains("Prime Location"), section:contains("Vibrant Community")').each((sectionIdx, section) => {
      // Find all h3, h4, or strong elements that might be card titles
      $(section).find("h3, h4, h5, strong").each((i, el) => {
        const titleText = $(el).text().trim();
        // Skip if it's a number like "01", "02", etc.
        if (/^\d+$/.test(titleText)) return;
        
        // Look for titles that are not too long and seem like card titles
        if (titleText.length > 5 && titleText.length < 100 && 
            !titleText.includes("Why Buy") && 
            !titleText.includes("Where Modern")) {
          // Try to find description - could be in next p, next div, or sibling
          const description = $(el).next("p").text().trim() || 
                             $(el).next("div").text().trim() ||
                             $(el).parent().next("p").text().trim() ||
                             $(el).siblings("p").first().text().trim() ||
                             $(el).closest("div, section").find("p").not($(el).parent()).first().text().trim();
          
          if (description && description.length > 20 && description.length < 500) {
            // Avoid duplicates
            const exists = whyBuyCards.some(card => card.title === titleText);
            if (!exists) {
              const imageIndex = cardImageIndex % whyBuyCardImages.length;
              whyBuyCards.push({
                title: titleText,
                description,
                imageSrc: whyBuyCardImages[imageIndex],
                imageAlt: titleText,
              });
              cardImageIndex++;
            }
          }
        }
      });
    });
    
    // Alternative: Look for specific card titles mentioned in the content
    // These are the actual card titles from the website
    const cardTitles = ["Prime Location", "Vibrant Community", "Transport Links", "Cultural Diversity", "Healthcare Access", "Investment Potential"];
    cardTitles.forEach((cardTitle) => {
      // Try multiple selectors to find the card title
      const titleEl = $(`h3:contains("${cardTitle}"), h4:contains("${cardTitle}"), h5:contains("${cardTitle}"), strong:contains("${cardTitle}"), b:contains("${cardTitle}")`).first();
      if (titleEl.length > 0) {
        const title = titleEl.text().trim();
        // Clean up title if it has extra text
        const cleanTitle = title.includes(cardTitle) ? cardTitle : title;
        
        // Find description - could be in next element, parent's next sibling, or within the same container
        const description = titleEl.next("p").text().trim() || 
                          titleEl.next("div").text().trim() ||
                          titleEl.parent().next("p").text().trim() ||
                          titleEl.parent().next("div").text().trim() ||
                          titleEl.siblings("p").first().text().trim() ||
                          titleEl.closest("div, section, article").find("p").not(titleEl.parent()).first().text().trim();
        
        if (description && description.length > 20 && description.length < 1000) {
          const exists = whyBuyCards.some(card => card.title === cleanTitle || card.title.includes(cardTitle));
          if (!exists) {
            // Map specific card titles to specific images
            let imageSrc = "/footer/livingincc/townhouse.webp"; // Default
            if (cleanTitle.includes("Prime Location")) {
              imageSrc = whyBuyCardImages[0];
            } else if (cleanTitle.includes("Vibrant Community") || cleanTitle.includes("Community")) {
              imageSrc = whyBuyCardImages[1];
            } else if (cleanTitle.includes("Transport")) {
              imageSrc = whyBuyCardImages[2];
            } else if (cleanTitle.includes("Cultural") || cleanTitle.includes("Diversity")) {
              imageSrc = whyBuyCardImages[3];
            } else if (cleanTitle.includes("Healthcare") || cleanTitle.includes("Health")) {
              imageSrc = whyBuyCardImages[4];
            } else if (cleanTitle.includes("Investment") || cleanTitle.includes("Potential")) {
              imageSrc = whyBuyCardImages[5];
            } else {
              const imageIndex = cardImageIndex % whyBuyCardImages.length;
              imageSrc = whyBuyCardImages[imageIndex];
              cardImageIndex++;
            }
            
            whyBuyCards.push({
              title: cleanTitle,
              description,
              imageSrc,
              imageAlt: cleanTitle,
            });
          }
        }
      }
    });
    
    // Also try to find cards by looking for numbered sections (01, 02, etc.)
    // Look for elements that contain just numbers like "01", "02", etc.
    $('h3, h4, h5, p, div, span').each((i, el) => {
      const text = $(el).text().trim();
      // Check if this element contains just a number like "01", "02", etc.
      if (/^0[1-6]$/.test(text) || text.match(/^##\s*0[1-6]$/)) {
        // Find the next heading or strong element which should be the card title
        let nextHeading = $(el).next("h3, h4, h5, strong, b").first();
        if (nextHeading.length === 0) {
          // Try finding in parent's next sibling
          nextHeading = $(el).parent().next().find("h3, h4, h5, strong, b").first();
        }
        if (nextHeading.length === 0) {
          // Try finding in the same container
          nextHeading = $(el).siblings("h3, h4, h5, strong, b").first();
        }
        
        if (nextHeading.length > 0) {
          const title = nextHeading.text().trim();
          // Find description
          let description = nextHeading.next("p").text().trim();
          if (!description) {
            description = nextHeading.parent().next("p").text().trim();
          }
          if (!description) {
            description = nextHeading.siblings("p").first().text().trim();
          }
          if (!description) {
            description = $(el).closest("div, section").find("p").not(nextHeading.parent()).first().text().trim();
          }
          
          if (title && description && title.length < 100 && description.length > 20 && description.length < 1000) {
            const exists = whyBuyCards.some(card => card.title === title);
            if (!exists && !title.includes("Why Buy") && !title.includes("Where Modern") && !title.match(/^0[1-6]$/)) {
              // Map specific card titles to specific images
              let imageSrc = "/footer/livingincc/townhouse.webp"; // Default
              if (title.includes("Prime Location")) {
                imageSrc = whyBuyCardImages[0];
              } else if (title.includes("Vibrant Community") || title.includes("Community")) {
                imageSrc = whyBuyCardImages[1];
              } else if (title.includes("Transport")) {
                imageSrc = whyBuyCardImages[2];
              } else if (title.includes("Cultural") || title.includes("Diversity")) {
                imageSrc = whyBuyCardImages[3];
              } else if (title.includes("Healthcare") || title.includes("Health")) {
                imageSrc = whyBuyCardImages[4];
              } else if (title.includes("Investment") || title.includes("Potential")) {
                imageSrc = whyBuyCardImages[5];
              } else {
                const imageIndex = cardImageIndex % whyBuyCardImages.length;
                imageSrc = whyBuyCardImages[imageIndex];
                cardImageIndex++;
              }
              
              whyBuyCards.push({
                title,
                description,
                imageSrc,
                imageAlt: title,
              });
            }
          }
        }
      }
    });
    
    // Final fallback: Look for the specific card structure pattern
    // The cards might be in a list or grid structure
    $('section:contains("Why Buy"), section:contains("Prime Location"), section:contains("Vibrant Community")').find('div, article, li, section').each((i, el) => {
      const $el = $(el);
      const heading = $el.find('h3, h4, h5, strong, b').first().text().trim();
      const description = $el.find('p').first().text().trim();
      
      if (heading && description && 
          heading.length > 5 && heading.length < 100 &&
          description.length > 20 && description.length < 1000 &&
          !heading.match(/^0[1-6]$/) &&
          !heading.includes("Why Buy") &&
          !heading.includes("Where Modern")) {
        const exists = whyBuyCards.some(card => card.title === heading);
        if (!exists) {
          // Map specific card titles to specific images
          let imageSrc = "/footer/livingincc/townhouse.webp"; // Default
          if (heading.includes("Prime Location")) {
            imageSrc = whyBuyCardImages[0];
          } else if (heading.includes("Vibrant Community") || heading.includes("Community")) {
            imageSrc = whyBuyCardImages[1];
          } else if (heading.includes("Transport")) {
            imageSrc = whyBuyCardImages[2];
          } else if (heading.includes("Cultural") || heading.includes("Diversity")) {
            imageSrc = whyBuyCardImages[3];
          } else if (heading.includes("Healthcare") || heading.includes("Health")) {
            imageSrc = whyBuyCardImages[4];
          } else if (heading.includes("Investment") || heading.includes("Potential")) {
            imageSrc = whyBuyCardImages[5];
          } else {
            const imageIndex = cardImageIndex % whyBuyCardImages.length;
            imageSrc = whyBuyCardImages[imageIndex];
            cardImageIndex++;
          }
          
          whyBuyCards.push({
            title: heading,
            description,
            imageSrc,
            imageAlt: heading,
          });
        }
      }
    });
    
    // Direct text-based extraction: Look for known card titles and their descriptions
    // This is a more reliable method when HTML structure is complex
    const cardData = [
      {
        title: "Prime Location",
        descriptionPattern: /Situated between the Southern Alps|city offers residents easy access|best of both worlds/i
      },
      {
        title: "Vibrant Community",
        descriptionPattern: /lively and supportive neighbourhood|strong sense of community|local events, markets/i
      },
      {
        title: "Transport Links",
        descriptionPattern: /driving, cycling, or using public transport|great transport links|efficiently and comfortably/i
      },
      {
        title: "Cultural Diversity",
        descriptionPattern: /rich and diverse living experience|international cuisine|cultural festivals/i
      },
      {
        title: "Healthcare Access",
        descriptionPattern: /top-notch healthcare facilities|hospitals, clinics|quality healthcare is readily available/i
      },
      {
        title: "Investment Potential",
        descriptionPattern: /financial growth|property value|strong real estate market|smart choice for homebuyers/i
      }
    ];
    
    cardData.forEach((card) => {
      // Check if we already have this card
      const exists = whyBuyCards.some(c => c.title === card.title);
      if (!exists) {
        // Find the section that contains this card title
        const section = $(`*:contains("${card.title}")`).filter((i, el) => {
          return $(el).text().includes(card.title);
        }).first();
        
        if (section.length > 0) {
          // Find description that matches the pattern
          const allText = section.text();
          const paragraphs = section.find('p').map((i, p) => $(p).text().trim()).get();
          
          for (const para of paragraphs) {
            if (card.descriptionPattern.test(para) && para.length > 20 && para.length < 1000) {
              // Map card titles to specific images
              let imageSrc = "/footer/livingincc/townhouse.webp"; // Default
              if (card.title === "Prime Location") {
                imageSrc = whyBuyCardImages[0];
              } else if (card.title === "Vibrant Community") {
                imageSrc = whyBuyCardImages[1];
              } else if (card.title === "Transport Links") {
                imageSrc = whyBuyCardImages[2];
              } else if (card.title === "Cultural Diversity") {
                imageSrc = whyBuyCardImages[3];
              } else if (card.title === "Healthcare Access") {
                imageSrc = whyBuyCardImages[4];
              } else if (card.title === "Investment Potential") {
                imageSrc = whyBuyCardImages[5];
              }
              
              whyBuyCards.push({
                title: card.title,
                description: para,
                imageSrc,
                imageAlt: card.title,
              });
              break;
            }
          }
          
          // If no matching paragraph found, try to get text near the title
          if (!whyBuyCards.some(c => c.title === card.title)) {
            const titleEl = section.find(`h3:contains("${card.title}"), h4:contains("${card.title}"), strong:contains("${card.title}")`).first();
            if (titleEl.length > 0) {
              const desc = titleEl.parent().find('p').first().text().trim() ||
                          titleEl.next('p').text().trim() ||
                          titleEl.closest('div, section').find('p').not(titleEl.parent()).first().text().trim();
              if (desc && desc.length > 20 && desc.length < 1000) {
                // Map card titles to specific images
                let imageSrc = "/footer/livingincc/townhouse.webp"; // Default
                if (card.title === "Prime Location") {
                  imageSrc = whyBuyCardImages[0];
                } else if (card.title === "Vibrant Community") {
                  imageSrc = whyBuyCardImages[1];
                } else if (card.title === "Transport Links") {
                  imageSrc = whyBuyCardImages[2];
                } else if (card.title === "Cultural Diversity") {
                  imageSrc = whyBuyCardImages[3];
                } else if (card.title === "Healthcare Access") {
                  imageSrc = whyBuyCardImages[4];
                } else if (card.title === "Investment Potential") {
                  imageSrc = whyBuyCardImages[5];
                }
                
                whyBuyCards.push({
                  title: card.title,
                  description: desc,
                  imageSrc,
                  imageAlt: card.title,
                });
              }
            }
          }
        }
      }
    });
    
    if (whyBuyHeading || whyBuySubHeading || whyBuyIntroText || whyBuyCards.length > 0) {
      // Replace % with space in all why buy content
      const cleanedCards = whyBuyCards.map(card => ({
        ...card,
        title: card.title.replace(/%/g, " "),
        description: card.description.replace(/%/g, " "),
      }));
      
      content.whyBuySection = {
        heading: whyBuyHeading ? whyBuyHeading.replace(/%/g, " ") : undefined,
        subHeading: whyBuySubHeading ? whyBuySubHeading.replace(/%/g, " ") : undefined,
        introText: whyBuyIntroText ? whyBuyIntroText.replace(/%/g, " ") : undefined,
        cards: cleanedCards.length > 0 ? cleanedCards : undefined,
      };
      console.log(`✓ Found why buy section: ${whyBuyHeading || "Why Buy"} (${whyBuyCards.length} cards)`);
    }
    
    // Extract FAQ Section
    const faqTitle = $('h2:contains("FAQ"), h2:contains("Frequently"), h2:contains("Questions")').first().text().trim();
    const faqQuestions: Array<{ id: number; question: string; answer: string }> = [];
    
    // Look for FAQ items - try multiple selectors
    $('section:contains("FAQ"), .faq, [class*="faq"], [id*="faq"]').each((sectionIdx, section) => {
      $(section).find("h3, h4, h5, dt, .question, .faq-question, [class*='question']").each((i, el) => {
        const question = $(el).text().trim();
        // Try to find answer in next element or sibling
        const answer = $(el).next("p, dd, div, .answer").text().trim() || 
                      $(el).parent().next("p, div").text().trim() ||
                      $(el).siblings("p, div").first().text().trim() ||
                      $(el).closest("div, section").find("p").not($(el)).first().text().trim();
        if (question && answer && question.length < 200 && answer.length > 10) {
          faqQuestions.push({
            id: faqQuestions.length + 1,
            question,
            answer,
          });
        }
      });
    });
    
    if (faqTitle || faqQuestions.length > 0) {
      // Replace % with space in FAQ content
      const cleanedFAQQuestions = faqQuestions.map(q => ({
        ...q,
        question: q.question.replace(/%/g, " "),
        answer: q.answer.replace(/%/g, " "),
      }));
      
      content.faqSection = {
        customTitle: (faqTitle || "Frequently Asked Questions").replace(/%/g, " "),
        customQuestions: cleanedFAQQuestions.length > 0 ? cleanedFAQQuestions : undefined,
      };
      console.log(`✓ Found FAQ section with ${faqQuestions.length} questions`);
    }
    
    // Extract Contact Us Section
    const contactHeading = $('h2:contains("Contact"), h2:contains("Get in touch"), h3:contains("Contact")').first().text().trim();
    
    // Extract email - decode URL encoding and remove %20
    let contactEmail = $('a[href^="mailto:"]').first().attr("href")?.replace("mailto:", "").trim();
    if (contactEmail) {
      // Decode URL encoding (e.g., %20 becomes space, %40 becomes @)
      try {
        contactEmail = decodeURIComponent(contactEmail);
      } catch (e) {
        // If decoding fails, just replace %20 with nothing
        contactEmail = contactEmail.replace(/%20/g, "").replace(/%/g, "");
      }
    } else {
      contactEmail = $('a:contains("@")').first().text().trim();
      if (contactEmail) {
        contactEmail = contactEmail.replace(/%20/g, "").replace(/%/g, "");
      }
    }
    
    // Extract phone and format it with spaces: +64 27 269 6357
    let contactPhone = $('a[href^="tel:"]').first().attr("href")?.replace("tel:", "").trim();
    if (!contactPhone) {
      contactPhone = $('a[href^="tel:"]').first().text().trim() ||
                    $('a:contains("+64")').first().text().trim();
    }
    
    // Format phone number with spaces: +64 27 269 6357
    if (contactPhone) {
      // Remove URL encoding first
      contactPhone = contactPhone.replace(/%20/g, "").replace(/%/g, "");
      
      // Remove all existing spaces and non-digit characters except +
      let cleaned = contactPhone.replace(/[^\d+]/g, "");
      
      // Format: +64 27 269 6357 (pattern: +64 followed by 2 digits, space, 3 digits, space, 4 digits)
      if (cleaned.startsWith("+64") && cleaned.length >= 11) {
        const digits = cleaned.substring(3); // Remove +64 prefix
        if (digits.length >= 8) {
          // Format as +64 XX XXX XXXX (2-3-4 digit pattern)
          const part1 = digits.substring(0, 2); // First 2 digits (27)
          const part2 = digits.substring(2, 5); // Next 3 digits (269)
          const part3 = digits.substring(5); // Remaining digits (6357)
          contactPhone = `+64 ${part1} ${part2} ${part3}`;
        } else {
          // If not enough digits, use default
          contactPhone = "+64 27 269 6357";
        }
      } else if (cleaned.startsWith("64") && cleaned.length >= 10) {
        // Handle case where + is missing
        const digits = cleaned.substring(2); // Remove 64 prefix
        if (digits.length >= 8) {
          const part1 = digits.substring(0, 2);
          const part2 = digits.substring(2, 5);
          const part3 = digits.substring(5);
          contactPhone = `+64 ${part1} ${part2} ${part3}`;
        } else {
          contactPhone = "+64 27 269 6357";
        }
      } else {
        // If it doesn't match the pattern, use default format
        contactPhone = "+64 27 269 6357";
      }
    } else {
      // Default phone number if not found
      contactPhone = "+64 27 269 6357";
    }
    
    if (contactHeading || contactEmail || contactPhone) {
      content.contactUsSection = {
        smallHeading: "Contact Us",
        heading: (contactHeading || "Contact us today to schedule a viewing and take the first step towards your dream house.").replace(/%/g, " "),
        email: contactEmail || "paiman@pradevelopments.co.nz",
        phone: contactPhone || "+64 27 269 6357",
      };
      console.log(`✓ Found contact section`);
    }
    
    // Extract Properties Section
    // Look for "Townhouses" small heading (usually h2 or h3) and "Townhouses for You" main heading (usually h2)
    // The small heading is typically just above the main heading
    const propertiesMainHeading = $('h2:contains("Townhouses for You"), h2:contains("Explore"), h2:contains("Properties")').first();
    
    // Try to find the small heading - it's usually the element just before the main heading
    let propertiesSmallHeading = "";
    if (propertiesMainHeading.length > 0) {
      // Look for small heading in previous sibling or parent's previous sibling
      const prevElement = propertiesMainHeading.prev("h2, h3, h4").first();
      if (prevElement.length > 0) {
        const prevText = prevElement.text().trim();
        // If it's a short text (likely a small heading), use it
        if (prevText.length < 50 && !prevText.includes("Townhouses for You") && !prevText.includes("Explore")) {
          propertiesSmallHeading = prevText;
        }
      }
      
      // If not found, try parent's previous sibling
      if (!propertiesSmallHeading) {
        const parentPrev = propertiesMainHeading.parent().prev().find("h2, h3, h4").first();
        if (parentPrev.length > 0) {
          const prevText = parentPrev.text().trim();
          if (prevText.length < 50) {
            propertiesSmallHeading = prevText;
          }
        }
      }
      
      // Fallback: look for "Townhouses" as standalone text
      if (!propertiesSmallHeading) {
        const townhousesHeading = $('h2:contains("Townhouses"), h3:contains("Townhouses")').filter((i, el) => {
          const text = $(el).text().trim();
          return text === "Townhouses" || (text === "Townhouses" && text.length < 50);
        }).first();
        if (townhousesHeading.length > 0) {
          propertiesSmallHeading = townhousesHeading.text().trim();
        }
      }
    }
    
    const mainHeadingText = propertiesMainHeading.length > 0 ? propertiesMainHeading.text().trim() : 
                           $('h2:contains("Properties")').first().text().trim() || "Townhouses for You";
    
    if (mainHeadingText || propertiesSmallHeading) {
      content.propertiesSection = {
        smallHeading: (propertiesSmallHeading || "Townhouses").replace(/%/g, " "),
        mainHeading: mainHeadingText.replace(/%/g, " "),
      };
      console.log(`✓ Found properties section: ${mainHeadingText || propertiesSmallHeading}`);
    }
    
    // Extract Get In Touch Section
    // Look for "Get in touch" or "Start the Conversation" heading
    const getInTouchHeading = $('h2:contains("Get in touch"), h2:contains("Get In Touch"), h2:contains("Start the Conversation"), h3:contains("Get in touch")').first().text().trim();
    
    // Get description - usually a paragraph after the heading or in the same section
    const getInTouchDescription = $('h2:contains("Get in touch"), h2:contains("Get In Touch"), h2:contains("Start the Conversation")').next("p").text().trim() ||
                                 $('h2:contains("Get in touch"), h2:contains("Get In Touch"), h2:contains("Start the Conversation")').parent().find("p").first().text().trim() ||
                                 $('section:contains("Get in touch"), section:contains("Start the Conversation")').find("p").first().text().trim() ||
                                 $('p:contains("Contact us today to learn more")').text().trim() ||
                                 $('p:contains("Start the Conversation")').text().trim();
    
    if (getInTouchHeading || getInTouchDescription) {
      content.getInTouchSection = {
        heading: getInTouchHeading ? getInTouchHeading.replace(/%/g, " ") : undefined,
        description: getInTouchDescription ? getInTouchDescription.replace(/%/g, " ") : undefined,
      };
      console.log(`✓ Found Get In Touch section: ${getInTouchHeading || "Get In Touch"}`);
    }
    
    return content;
  } catch (error) {
    console.error("❌ Error scraping page:", error);
    throw error;
  }
}

async function seedSEOPage(url: string, slug: string) {
  try {
    console.log(`\n🚀 Starting scrape and seed process for: ${slug}`);
    console.log(`📍 URL: ${url}\n`);
    
    // Step 1: Scrape content from old website
    const scrapedContent = await scrapePageContent(url);
    
    // Step 2: Fetch existing page from Sanity (if it exists)
    console.log(`\n📖 Fetching existing page from Sanity...`);
    const existingPage = await client.fetch(
      `*[_type == "seoAndOtherPages" && slug.current == $slug][0]{
        _id,
        slug,
        seoSettings,
        bannerSection,
        boldVisionSection,
        livingInCCSection,
        whyBuySection,
        faqSection,
        contactUsSection,
        propertiesSection
      }`,
      { slug }
    );
    
    if (existingPage) {
      console.log(`✓ Found existing page with ID: ${existingPage._id}`);
      console.log(`✓ Preserving existing SEO settings`);
    } else {
      console.log(`ℹ No existing page found. Will create new page.`);
    }
    
    // Step 3: Prepare the document
    // Preserve SEO settings if they exist, otherwise create minimal ones
    const seoSettings = existingPage?.seoSettings || {
      metaTitle: scrapedContent.bannerSection?.heading || `Townhouses for Sale in Christchurch`,
      metaDescription: scrapedContent.boldVisionSection?.text?.substring(0, 160) || `Experience modern living with PRA Developments townhouses in Christchurch.`,
      robotsIndex: "index",
      robotsFollow: "follow",
      twitterCardType: "summary_large_image",
    };
    
    // Merge scraped content with existing content (scraped takes precedence for content sections)
    const documentData = {
      _id: existingPage?._id || `seoPage-${slug}`,
      _type: "seoAndOtherPages",
      slug: {
        _type: "slug",
        current: slug,
      },
      seoSettings, // Preserve existing SEO settings
      // Update content sections with scraped data (only if scraped data exists)
      ...(scrapedContent.bannerSection && {
        bannerSection: {
          ...existingPage?.bannerSection,
          ...scrapedContent.bannerSection,
        },
      }),
      ...(scrapedContent.boldVisionSection && {
        boldVisionSection: {
          ...existingPage?.boldVisionSection,
          ...scrapedContent.boldVisionSection,
        },
      }),
      ...(scrapedContent.livingInCCSection && {
        livingInCCSection: {
          ...existingPage?.livingInCCSection,
          ...scrapedContent.livingInCCSection,
        },
      }),
      ...(scrapedContent.whyBuySection && {
        whyBuySection: {
          ...existingPage?.whyBuySection,
          ...scrapedContent.whyBuySection,
        },
      }),
      ...(scrapedContent.faqSection && {
        faqSection: {
          faqType: scrapedContent.faqSection.customQuestions ? "custom" : "predefined",
          ...(scrapedContent.faqSection.customQuestions && {
            customTitle: scrapedContent.faqSection.customTitle,
            customQuestions: scrapedContent.faqSection.customQuestions,
          }),
          ...(!scrapedContent.faqSection.customQuestions && {
            pageIdentifier: "townhouse",
          }),
        },
      }),
      ...(scrapedContent.contactUsSection && {
        contactUsSection: {
          ...existingPage?.contactUsSection,
          ...scrapedContent.contactUsSection,
        },
      }),
      ...(scrapedContent.propertiesSection && {
        propertiesSection: {
          ...existingPage?.propertiesSection,
          ...scrapedContent.propertiesSection,
        },
      }),
      ...(scrapedContent.getInTouchSection && {
        getInTouchSection: {
          ...existingPage?.getInTouchSection,
          ...scrapedContent.getInTouchSection,
        },
      }),
    };
    
    // Step 4: Create or update the document
    console.log(`\n💾 Upserting page to Sanity...`);
    await client.createOrReplace(documentData);
    
    console.log(`\n✅ Successfully seeded page: ${slug}`);
    console.log(`   Document ID: ${documentData._id}`);
    console.log(`   SEO settings: ${existingPage ? "Preserved" : "Created"}`);
    console.log(`   Content sections: Updated with scraped data`);
    
  } catch (error) {
    console.error("\n❌ Error seeding page:", error);
    process.exit(1);
  }
}

// Main execution
async function main() {
  const url = process.argv[2];
  const slug = process.argv[3];
  
  if (!url || !slug) {
    console.error("❌ Usage: tsx scripts/scrape-and-seed-seo-page.ts <url> <slug>");
    console.error("   Example: tsx scripts/scrape-and-seed-seo-page.ts http://103.96.117.130/~pradevelopments/townhouses-in-christchurch/ townhouses-in-christchurch");
    process.exit(1);
  }
  
  await seedSEOPage(url, slug);
}

main();

