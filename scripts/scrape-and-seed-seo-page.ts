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
  strengthsSection?: {
    smallHeading?: string;
    mainHeading?: string;
    cards?: Array<{
      icon?: string;
      title?: string;
      description?: string;
    }>;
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
    
    // Extract FAQ Section - Make sure we only get FAQ from the actual FAQ section, not from "Our Strengths" or other sections
    const faqTitle = $('h2:contains("FAQ"), h2:contains("Frequently"), h2:contains("Questions")').first().text().trim();
    const faqQuestions: Array<{ id: number; question: string; answer: string }> = [];
    const processedQuestions = new Set<string>(); // Track processed questions to avoid duplicates
    
    // Find the FAQ section specifically - exclude "Our Strengths" and other sections
    // Look for section that contains "Frequently Asked Questions" heading
    let faqSectionElement = $('section:contains("Frequently Asked Questions"), section:contains("FAQ"), section:contains("Frequently")')
      .filter((i, el) => {
        const text = $(el).text();
        // Exclude sections that contain "Our Strengths" or "What Sets Us Apart"
        return !text.includes("Our Strengths") && 
               !text.includes("What Sets Us Apart") &&
               !text.includes("Kiwi Owned") &&
               !text.includes("Modern Design") &&
               !text.includes("Unparalleled Quality") &&
               !text.includes("Expertise") &&
               !text.includes("Curated Assistance");
      })
      .first();
    
    // If not found, try to find by looking for FAQ questions directly (h5 elements with questions)
    if (faqSectionElement.length === 0) {
      // Look for h5 elements that contain FAQ questions (based on website structure: ##### What is a Townhouse?)
      const questionElements = $('h5:contains("What is"), h5:contains("What should"), h5:contains("Are"), h5:contains("How"), h5:contains("Does")');
      if (questionElements.length > 0) {
        // Find the parent section of these questions, but exclude "Our Strengths"
        questionElements.each((i, el) => {
          const $el = $(el);
          const parentSection = $el.closest('section, div');
          const sectionText = parentSection.text();
          
          // Make sure it's not in "Our Strengths" section
          if (!sectionText.includes("Our Strengths") && 
              !sectionText.includes("What Sets Us Apart") &&
              !sectionText.includes("Kiwi Owned") &&
              (sectionText.includes("FAQ") || 
               sectionText.includes("Frequently") || 
               sectionText.includes("Questions") ||
               questionElements.length >= 3)) { // If we found 3+ questions, it's likely the FAQ section
            if (faqSectionElement.length === 0) {
              faqSectionElement = parentSection;
            }
            return false; // Break the loop
          }
        });
      }
    }
    
    if (faqSectionElement.length > 0) {
      const $section = $(faqSectionElement);
      console.log(`  📋 Found FAQ section element`);
      
      // Method 1: Look for FAQ items - prioritize h5 (#####) which is commonly used for FAQ questions
      // Based on the website structure, FAQ questions are in h5 tags
      let questionElements = $section.find("h5").filter((i, el) => {
        const text = $(el).text().trim();
        // Look for elements that are questions (contain question words or end with ?)
        const isQuestion = text.includes("?") || 
                          text.startsWith("What") || 
                          text.startsWith("How") || 
                          text.startsWith("Are") ||
                          text.startsWith("Is") ||
                          text.startsWith("Can") ||
                          text.startsWith("Does") ||
                          text.startsWith("Will");
        // Filter out non-question elements
        return isQuestion &&
               text.length > 5 && text.length < 200 && 
               !text.includes("Frequently Asked") && 
               !text.includes("FAQ");
      });
      
      // If no h5 questions found, try h4, h6
      if (questionElements.length === 0) {
        questionElements = $section.find("h4, h6").filter((i, el) => {
          const text = $(el).text().trim();
          const isQuestion = text.includes("?") || 
                            text.startsWith("What") || 
                            text.startsWith("How") || 
                            text.startsWith("Are") ||
                            text.startsWith("Is");
          return isQuestion &&
                 text.length > 5 && text.length < 200 && 
                 !text.includes("Frequently Asked") && 
                 !text.includes("FAQ");
        });
      }
      
      // If still no questions, try other selectors
      if (questionElements.length === 0) {
        questionElements = $section.find("h3, dt, .question, .faq-question, [class*='question'], strong").filter((i, el) => {
          const text = $(el).text().trim();
          const isQuestion = text.includes("?") || 
                            text.startsWith("What") || 
                            text.startsWith("How") || 
                            text.startsWith("Are");
          return isQuestion &&
                 text.length > 5 && text.length < 200 && 
                 !text.includes("Frequently Asked") && 
                 !text.includes("FAQ");
        });
      }
      
      console.log(`  📋 Found ${questionElements.length} potential FAQ question elements`);
      
      // Convert questionElements to array to work with indices
      const questionElementsArray = questionElements.toArray();
      
      questionElementsArray.forEach((questionEl, i) => {
        const $questionEl = $(questionEl);
        const question = $questionEl.text().trim();
        
        // Skip if this question is already added or processed
        if (processedQuestions.has(question) || faqQuestions.some(q => q.question === question)) {
          return;
        }
        processedQuestions.add(question);
        
        // Try multiple strategies to find the answer for THIS specific question
        // Since answers are hidden until expanded, we need to look for hidden/collapsed elements
        let answer = "";
        
        // Strategy 1: Use exact next question matching to stop extraction precisely
        // Get the exact next question text first
        let nextQuestionText = "";
        if (i + 1 < questionElementsArray.length) {
          const $nextQuestionEl = $(questionElementsArray[i + 1]);
          nextQuestionText = $nextQuestionEl.text().trim();
        }
        
        // Strategy 1a: Use text-based extraction with exact next question matching
        const sectionText = $section.text();
        const questionIndex = sectionText.indexOf(question);
        if (questionIndex >= 0 && nextQuestionText) {
          // Get text after the question
          let textAfterQuestion = sectionText.substring(questionIndex + question.length).trim();
          
          // Find the exact position of the next question
          const nextQuestionIndex = textAfterQuestion.indexOf(nextQuestionText);
          if (nextQuestionIndex > 20) {
            // Extract only up to the next question
            answer = textAfterQuestion.substring(0, nextQuestionIndex).trim();
            
            // Aggressive cleanup - remove any trailing question-like text
            answer = answer.replace(/\s+(What|How|Are|Is|Can|Does|Will|Where|When|Why)\s+[A-Z][^.]*$/, "").trim();
            answer = answer.replace(/\s+(What should|How does|What are|Are Christchurch|How is|What is a)[^.]*$/, "").trim();
            // Remove any trailing whitespace and gaps
            answer = answer.replace(/[\s\n\r\t]+$/, "").trim();
          }
        }
        
        // Strategy 1b: If text-based didn't work, use DOM traversal with strict stopping
        if (!answer || answer.length < 20) {
          let answerText = "";
          let answerParts: string[] = [];
          
          // Get all following siblings until we hit the next question
          const followingElements = $questionEl.nextAll();
          let foundGap = false;
          let consecutiveEmptyElements = 0;
          
          for (let k = 0; k < followingElements.length; k++) {
            const $currentEl = $(followingElements[k]);
            
            // Stop if we hit another heading (h4, h5, h6) - that's definitely the next question
            if ($currentEl.is("h4, h5, h6")) {
              break;
            }
            
            const elementText = $currentEl.text().trim();
            
            // FIRST: Check if this element contains ANY part of the next question - STOP IMMEDIATELY
            if (nextQuestionText) {
              // Check if element contains the next question (full or partial)
              if (elementText.includes(nextQuestionText) || 
                  (nextQuestionText.length > 20 && elementText.includes(nextQuestionText.substring(0, 20))) ||
                  (nextQuestionText.length > 10 && elementText.includes(nextQuestionText.substring(0, 10)))) {
                break; // STOP IMMEDIATELY - this is the next question
              }
              
              // Also check for common question patterns from the next question
              const nextQuestionWords = nextQuestionText.split(" ").slice(0, 3).join(" ");
              if (nextQuestionWords.length > 5 && elementText.includes(nextQuestionWords)) {
                break;
              }
            }
            
            // Check for gaps - empty elements or elements with only whitespace
            if (!elementText || elementText.length === 0) {
              consecutiveEmptyElements++;
              // If we see multiple empty elements, it's likely a gap before the next question
              if (consecutiveEmptyElements >= 1) {
                foundGap = true;
              }
              continue;
            } else {
              // If we had a gap and now see text, check if it's the next question
              if (foundGap) {
                // Check if this looks like a question
                const looksLikeQuestion = elementText.startsWith("What") || elementText.startsWith("How") || 
                                         elementText.startsWith("Are") || elementText.startsWith("Is") ||
                                         elementText.startsWith("Can") || elementText.startsWith("Does") ||
                                         elementText.startsWith("Will") || elementText.includes("?");
                if (looksLikeQuestion) {
                  break; // Stop at gap + question
                }
              }
              consecutiveEmptyElements = 0;
            }
            
            // Check if this element or its direct children are bold (likely the next question)
            const hasBoldTag = $currentEl.is("strong, b, h1, h2, h3, h4, h5, h6") || 
                              $currentEl.find("> strong, > b, > h1, > h2, > h3, > h4, > h5, > h6").length > 0;
            const hasBoldClass = $currentEl.hasClass(/bold|strong|heading|font-bold|font-semibold|urw-bold/i) || 
                                 $currentEl.find("> .bold, > .font-bold, > .font-semibold, > .urw-bold").length > 0;
            
            // Check if element looks like a question
            const looksLikeQuestion = (elementText.length < 200 && elementText.includes("?")) ||
                                      elementText.startsWith("What") || elementText.startsWith("How") || 
                                      elementText.startsWith("Are") || elementText.startsWith("Is") ||
                                      elementText.startsWith("Can") || elementText.startsWith("Does") ||
                                      elementText.startsWith("Will");
            
            // If we found a gap and then encounter bold text that looks like a question, stop
            if (foundGap && (hasBoldTag || hasBoldClass) && looksLikeQuestion) {
              break;
            }
            
            // If element is bold and looks like a question, stop (even without gap)
            if ((hasBoldTag || hasBoldClass) && looksLikeQuestion) {
              break;
            }
            
            // If element contains question pattern and is short, it might be the start of next question
            if (elementText.length < 100 && (elementText.includes("How does") || 
                elementText.includes("What are") || elementText.includes("Are Christchurch") ||
                elementText.includes("What should") || elementText.includes("How is"))) {
              break;
            }
            
            // Collect this element's text if it looks like answer content
            // Answers are continuous paragraphs, not questions
            if (elementText && elementText.length > 3 && !elementText.includes("?") && 
                !elementText.startsWith("What") && !elementText.startsWith("How") && 
                !elementText.startsWith("Are") && !elementText.startsWith("Is") &&
                !elementText.startsWith("Can") && !elementText.startsWith("Does") &&
                !elementText.startsWith("Will")) {
              answerParts.push(elementText);
              answerText += (answerText ? " " : "") + elementText;
            }
          }
          
          // Clean up the answer - remove any trailing question text that might have been included
          if (answerText) {
            // Remove any trailing text that looks like the start of a question
            answerText = answerText.replace(/\s+(What|How|Are|Is|Can|Does|Will|Where|When|Why)\s+[A-Z][^.]*$/, "").trim();
            // Remove any trailing partial question text
            answerText = answerText.replace(/\s+(How does|What are|Are Christchurch|How is|What should|What is a)[^.]*$/, "").trim();
            // Remove trailing whitespace
            answerText = answerText.replace(/[\s\n\r\t]+$/, "").trim();
            
            // Final cleanup - if answer ends with question-like text, remove it
            if (nextQuestionText && answerText.endsWith(nextQuestionText.substring(0, Math.min(20, nextQuestionText.length)))) {
              const endIndex = answerText.lastIndexOf(nextQuestionText.substring(0, Math.min(20, nextQuestionText.length)));
              if (endIndex > 0) {
                answerText = answerText.substring(0, endIndex).trim();
              }
            }
          }
          
          // If we collected answer text, use it
          if (answerText.trim().length > 20 && answerText.trim().length < 2000) {
            answer = answerText.trim();
          }
        }
        
        // Final aggressive cleanup - remove any remaining question text
        if (answer && nextQuestionText) {
          // Remove the next question if it somehow got included
          if (answer.includes(nextQuestionText)) {
            const index = answer.indexOf(nextQuestionText);
            answer = answer.substring(0, index).trim();
          }
          // Extra guard: strip any later question text if present
          for (let j = i + 1; j < questionElementsArray.length; j++) {
            const nq = $(questionElementsArray[j]).text().trim();
            if (!nq) continue;
            const slice = nq.substring(0, Math.min(20, nq.length));
            if (slice.length > 5 && answer.includes(slice)) {
              const cut = answer.indexOf(slice);
              answer = answer.substring(0, cut).trim();
              break;
            }
          }
          // Remove partial next question
          if (nextQuestionText.length > 10) {
            const partial = nextQuestionText.substring(0, 10);
            if (answer.endsWith(partial)) {
              const index = answer.lastIndexOf(partial);
              if (index > 0) {
                answer = answer.substring(0, index).trim();
              }
            }
          }
        }
        
        // If still no answer, use fallback
        if (!answer || answer.length < 20) {
          // Fallback: Use text-based extraction from the entire section
          // This works even if answers are hidden because we're working with the full text content
          const sectionText = $section.text();
          const questionIndex = sectionText.indexOf(question);
          if (questionIndex >= 0) {
            // Get text after the question
            let textAfterQuestion = sectionText.substring(questionIndex + question.length).trim();
            
            // Find the next question to stop at - check all questions that come after this one
            let nextQuestionText = "";
            let nextQuestionIndex = -1;
            
            // Look for the next question in the array (questions are in order)
            for (let j = i + 1; j < questionElementsArray.length; j++) {
              const $nextQuestionEl = $(questionElementsArray[j]);
              const nextQuestion = $nextQuestionEl.text().trim();
              const nextQuestionPos = sectionText.indexOf(nextQuestion, questionIndex + question.length);
              
              if (nextQuestionPos > questionIndex && (nextQuestionIndex === -1 || nextQuestionPos < nextQuestionIndex)) {
                nextQuestionText = nextQuestion;
                nextQuestionIndex = nextQuestionPos;
              }
            }
            
            // If we found the next question, extract text up to it
            if (nextQuestionIndex > 0 && nextQuestionText) {
              const answerEndIndex = nextQuestionIndex - (questionIndex + question.length);
              if (answerEndIndex > 20) {
                answer = textAfterQuestion.substring(0, answerEndIndex).trim();
              }
            } else {
              // If no next question found, try to find it using pattern matching
              const nextQuestionPattern = /(?:^|\s)(What|How|Are|Is|Can|Does|Will|Where|When|Why)\s+[A-Z][^?]*\?/;
              const nextQuestionMatch = textAfterQuestion.match(nextQuestionPattern);
              
              if (nextQuestionMatch) {
                const matchIndex = textAfterQuestion.indexOf(nextQuestionMatch[0]);
                if (matchIndex > 20) {
                  answer = textAfterQuestion.substring(0, matchIndex).trim();
                }
              } else {
                // If still no next question found, take reasonable amount of text
                if (textAfterQuestion.length > 20) {
                  answer = textAfterQuestion.substring(0, 500).trim();
                }
              }
            }
            
            // Clean up the answer
            if (answer) {
              answer = answer.replace(/\s+(What|How|Are|Is|Can|Does|Will|Where|When|Why)\s+[A-Z][^.]*$/, "").trim();
              answer = answer.replace(/^[\s\n\r\t]+|[\s\n\r\t]+$/g, "").trim();
              if (answer.length < 20) {
                answer = "";
              }
            }
          }
        }
        
        // Strategy 2: Look for answer in the closest FAQ item container
        // FAQ items are often structured as: <div> <h5>question</h5> <div hidden> <p>answer</p> </div> </div>
        if (!answer) {
          const faqItem = $questionEl.closest("div, li, article");
          if (faqItem.length > 0) {
            // Look for paragraphs that come AFTER the question in the DOM
            // Get all elements in the container
            const allElements = faqItem.contents();
            let foundQuestion = false;
            let answerFound = false;
            
            allElements.each((i, el) => {
              const $el = $(el);
              
              // Check if this is the question element
              if ($el.is($questionEl) || $el.find($questionEl).length > 0) {
                foundQuestion = true;
                return; // Continue to next element
              }
              
              // If we've found the question, look for the answer
              if (foundQuestion && !answerFound) {
                // Check if this element contains text that looks like an answer
                const text = $el.text().trim();
                if (text && text.length > 20 && text.length < 2000) {
                  // Check if it looks like an answer (not a question)
                  if (!text.startsWith("What") && !text.startsWith("How") && !text.startsWith("Are") && 
                      !text.startsWith("Is") && !text.startsWith("Can") && !text.startsWith("Does") &&
                      !text.includes("?")) {
                    // Look for paragraph inside this element
                    const pInside = $el.find("p").first();
                    if (pInside.length > 0) {
                      const pText = pInside.text().trim();
                      if (pText.length > 20 && pText.length < 2000) {
                        answer = pText;
                        answerFound = true;
                        return false; // Break
                      }
                    } else if ($el.is("p")) {
                      answer = text;
                      answerFound = true;
                      return false; // Break
                    }
                  }
                }
              }
            });
          }
        }
        
        // Strategy 2: Look for answer in next sibling elements (even if hidden)
        // Answers might be in a collapsed div that's a sibling
        if (!answer) {
          const nextSiblings = $questionEl.nextAll();
          nextSiblings.each((i, el) => {
            const $el = $(el);
            // Stop if we hit another question
            if ($el.is("h4, h5, h6") || $el.find("h4, h5, h6").length > 0) {
              return false; // Break
            }
            
            // Get text from this element (even if it's hidden)
            const text = $el.text().trim();
            if (text && text.length > 20 && text.length < 2000 && !text.includes("?")) {
              // Check if it looks like an answer
              if (!text.startsWith("What") && !text.startsWith("How") && !text.startsWith("Are") && 
                  !text.startsWith("Is") && !text.startsWith("Can") && !text.startsWith("Does")) {
                answer = text;
                return false; // Break
              }
            }
            
            // Also check for paragraphs inside this element
            const pInside = $el.find("p").first();
            if (pInside.length > 0) {
              const pText = pInside.text().trim();
              if (pText.length > 20 && pText.length < 2000 && !pText.includes("?")) {
                answer = pText;
                return false; // Break
              }
            }
          });
        }
        
        // Strategy 3: Use text-based extraction from the entire section
        // Get all text from the section, find the question, and extract text after it until next question
        if (!answer) {
          const sectionText = $section.text();
          const questionIndex = sectionText.indexOf(question);
          if (questionIndex >= 0) {
            // Get text after the question
            let textAfterQuestion = sectionText.substring(questionIndex + question.length).trim();
            
            // Find the next question to stop at
            const nextQuestionPattern = /^(What|How|Are|Is|Can|Does|Will|Where|When|Why)\s+[A-Z]/;
            const nextQuestionMatch = textAfterQuestion.match(nextQuestionPattern);
            
            if (nextQuestionMatch) {
              const nextQuestionIndex = textAfterQuestion.indexOf(nextQuestionMatch[0]);
              if (nextQuestionIndex > 20) {
                answer = textAfterQuestion.substring(0, nextQuestionIndex).trim();
              }
            } else {
              // If no next question found, take reasonable amount of text
              // Limit to first 1000 characters to avoid taking too much
              if (textAfterQuestion.length > 20) {
                answer = textAfterQuestion.substring(0, 1000).trim();
              }
            }
            
            // Clean up the answer - remove any leading question words that might have been included
            if (answer) {
              answer = answer.replace(/^(What|How|Are|Is|Can|Does|Will|Where|When|Why)\s+[A-Z].*$/, "").trim();
              // If answer is still valid after cleanup
              if (answer.length < 20) {
                answer = ""; // Reset if too short after cleanup
              }
            }
          }
        }
        
        // Strategy 4: Look for answer using nextUntil (get all content until next question)
        // This should work even if elements are hidden
        if (!answer) {
          const followingContent = $questionEl.nextUntil("h4, h5, h6");
          if (followingContent.length > 0) {
            // Get all text from following elements
            let combinedText = "";
            followingContent.each((i, el) => {
              const $el = $(el);
              const text = $el.text().trim();
              if (text && text.length > 3) {
                combinedText += (combinedText ? " " : "") + text;
              }
            });
            
            combinedText = combinedText.trim();
            if (combinedText.length > 20 && combinedText.length < 2000) {
              answer = combinedText;
            } else {
              // Try to get just the first paragraph
              const firstP = followingContent.filter("p").first();
              if (firstP.length > 0) {
                const pText = firstP.text().trim();
                if (pText.length > 20 && pText.length < 2000) {
                  answer = pText;
                }
              }
            }
          }
        }
        
        // Strategy 2: Look for answer in the parent's next sibling
        if (!answer) {
          const parentNext = $questionEl.parent().next();
          if (parentNext.length > 0) {
            const parentNextText = parentNext.find("p").first().text().trim() || parentNext.text().trim();
            if (parentNextText.length > 20 && parentNextText.length < 2000) {
              answer = parentNextText;
            }
          }
        }
        
        // Strategy 3: Look for answer in the same container (div/article) but after the question
        if (!answer) {
          const container = $questionEl.closest("div, article, section, li");
          if (container.length > 0) {
            // Find all elements after the question in this container
            const allAfter = container.contents().toArray();
            const questionIndex = allAfter.findIndex(el => $(el).is($questionEl) || $(el).find($questionEl).length > 0);
            
            if (questionIndex >= 0) {
              // Look for the first paragraph after the question
              for (let j = questionIndex + 1; j < allAfter.length; j++) {
                const afterEl = $(allAfter[j]);
                if (afterEl.is("p") || afterEl.find("p").length > 0) {
                  const afterText = afterEl.is("p") ? afterEl.text().trim() : afterEl.find("p").first().text().trim();
                  if (afterText.length > 20 && afterText.length < 2000 && !afterText.includes("?")) {
                    answer = afterText;
                    break;
                  }
                }
              }
            }
          }
        }
        
        // Strategy 4: Look for answer in siblings
        if (!answer) {
          const siblings = $questionEl.siblings("p, div");
          if (siblings.length > 0) {
            const firstSiblingText = siblings.first().text().trim();
            if (firstSiblingText.length > 20 && firstSiblingText.length < 2000) {
              answer = firstSiblingText;
            }
          }
        }
        
        // Only add if we found both question and answer
        if (question && answer && question.length < 200 && answer.length > 10) {
          faqQuestions.push({
            id: faqQuestions.length + 1,
            question,
            answer,
          });
          console.log(`    ✓ Extracted FAQ: "${question.substring(0, 50)}..." -> "${answer.substring(0, 50)}..."`);
        } else {
          console.log(`    ⚠ Skipped FAQ question (no answer found): "${question.substring(0, 50)}..."`);
        }
      });
      
      // Method 2: Look for FAQ items in a more structured format (like definition lists or specific FAQ containers)
      // Try to find FAQ items that might be in a list or structured container
      $section.find("dl, .faq-item, [class*='faq-item'], li").each((i, item) => {
        const $item = $(item);
        const questionEl = $item.find("dt, h3, h4, h5, strong, .question").first();
        const answerEl = $item.find("dd, p, .answer, div p").first();
        
        if (questionEl.length > 0 && answerEl.length > 0) {
          const question = questionEl.text().trim();
          const answer = answerEl.text().trim();
          
          // Skip if already added or processed
          if (!processedQuestions.has(question) && 
              !faqQuestions.some(q => q.question === question) && 
              question.length > 5 && question.length < 200 && 
              answer.length > 20 && answer.length < 2000) {
            processedQuestions.add(question);
            faqQuestions.push({
              id: faqQuestions.length + 1,
              question,
              answer,
            });
          }
        }
      });
      
      // Method 3: Look for FAQ pattern where questions are headings followed by paragraphs
      // This handles cases where FAQ items are structured as: h4/h5 (question) followed by p (answer)
      $section.find("h4, h5, h6").each((i, headingEl) => {
        const $heading = $(headingEl);
        const question = $heading.text().trim();
        
        // Skip if it's not a question (too long, doesn't end with ?, etc.) or already processed
        if (question.length < 10 || question.length > 200 || 
            processedQuestions.has(question) ||
            faqQuestions.some(q => q.question === question)) {
          return;
        }
        processedQuestions.add(question);
        
        // Look for the answer - should be the next paragraph or div
        let answer = "";
        const nextP = $heading.nextUntil("h3, h4, h5, h6").filter("p").first();
        if (nextP.length > 0) {
          answer = nextP.text().trim();
        } else {
          // Try next sibling
          const nextSibling = $heading.next();
          if (nextSibling.is("p")) {
            answer = nextSibling.text().trim();
          } else if (nextSibling.find("p").length > 0) {
            answer = nextSibling.find("p").first().text().trim();
          }
        }
        
        if (answer && answer.length > 20 && answer.length < 2000) {
          faqQuestions.push({
            id: faqQuestions.length + 1,
            question,
            answer,
          });
        }
      });
    } else {
      // Fallback: Look for FAQ items by finding the section that contains FAQ questions
      // Look for elements that contain question marks and are likely FAQ questions
      $('*:contains("What is a Townhouse"), *:contains("What should I look for")').each((i, el) => {
        const $el = $(el);
        // Check if this element is in a FAQ section (not in Our Strengths)
        const parentSection = $el.closest('section, div');
        const sectionText = parentSection.text();
        
        // Skip if it's in "Our Strengths" section
        if (sectionText.includes("Our Strengths") || 
            sectionText.includes("What Sets Us Apart") ||
            sectionText.includes("Kiwi Owned")) {
          return;
        }
        
        // Check if parent section contains FAQ-related text
        if (sectionText.includes("FAQ") || 
            sectionText.includes("Frequently") || 
            sectionText.includes("Questions") ||
            $el.text().includes("?")) {
          const question = $el.text().trim();
          
          if (!processedQuestions.has(question) && 
              question.length > 10 && 
              question.length < 200 &&
              question.includes("?")) {
            processedQuestions.add(question);
            
            // Find the answer for this question
            let answer = "";
            const nextP = $el.next("p").text().trim() || 
                         $el.parent().next("p").text().trim() ||
                         $el.nextAll("p").first().text().trim();
            
            if (nextP && nextP.length > 20) {
              answer = nextP;
            }
            
            if (answer) {
              faqQuestions.push({
                id: faqQuestions.length + 1,
                question,
                answer,
              });
            }
          }
        }
      });
    }
    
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
        email: contactEmail || "paiman@pradevelopments.com.au",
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
    
    // Extract Our Strengths Section
    // Look for "Our Strengths" or "What Sets Us Apart" section
    const strengthsSmallHeading = $('h2:contains("Our Strengths"), h3:contains("Our Strengths"), *:contains("Our Strengths & Commitment")').first().text().trim() ||
                                 "Our Strengths & Commitment";
    const strengthsMainHeading = $('h2:contains("What Sets Us Apart"), h3:contains("What Sets Us Apart")').first().text().trim();
    
    const strengthsCards: Array<{ icon?: string; title?: string; description?: string }> = [];
    
    // Find the strengths section
    const strengthsSection = $('section:contains("Our Strengths"), section:contains("What Sets Us Apart")').first();
    
    if (strengthsSection.length > 0 || strengthsMainHeading) {
      // Extract strength cards - look for items with titles like "Kiwi Owned", "Modern Design", etc.
      const strengthTitles = ["Kiwi Owned", "Modern Design", "Unparalleled Quality", "Expertise", "Curated Assistance", "Competitive Prices"];
      
      strengthTitles.forEach((title) => {
        // Find the element containing this title
        const titleEl = strengthsSection.length > 0 
          ? strengthsSection.find(`h3:contains("${title}"), h4:contains("${title}"), h5:contains("${title}"), h6:contains("${title}"), strong:contains("${title}"), b:contains("${title}")`).first()
          : $(`h3:contains("${title}"), h4:contains("${title}"), h5:contains("${title}"), h6:contains("${title}"), strong:contains("${title}"), b:contains("${title}")`).first();
        
        if (titleEl.length > 0) {
          const cardTitle = titleEl.text().trim();
          // Find description - usually in next paragraph or sibling
          const description = titleEl.next("p").text().trim() ||
                            titleEl.parent().next("p").text().trim() ||
                            titleEl.siblings("p").first().text().trim() ||
                            titleEl.closest("div, article").find("p").not(titleEl.parent()).first().text().trim();
          
          if (description && description.length > 10) {
            strengthsCards.push({
              icon: "inline", // Default icon
              title: cardTitle.replace(/%/g, " "),
              description: description.replace(/%/g, " "),
            });
          }
        }
      });
      
      // Also try to find cards by looking for h3/h4/h5/h6 elements in the strengths section
      if (strengthsCards.length === 0 && strengthsSection.length > 0) {
        strengthsSection.find("h3, h4, h5, h6").each((i, el) => {
          const $el = $(el);
          const title = $el.text().trim();
          
          // Skip if it's the main heading or too long
          if (title.length > 5 && title.length < 100 && 
              !title.includes("Our Strengths") && 
              !title.includes("What Sets Us Apart")) {
            const description = $el.next("p").text().trim() ||
                              $el.parent().next("p").text().trim() ||
                              $el.siblings("p").first().text().trim();
            
            if (description && description.length > 10 && 
                !strengthsCards.some(card => card.title === title)) {
              strengthsCards.push({
                icon: "inline", // Default icon
                title: title.replace(/%/g, " "),
                description: description.replace(/%/g, " "),
              });
            }
          }
        });
      }
      
      if (strengthsMainHeading || strengthsCards.length > 0) {
        content.strengthsSection = {
          smallHeading: strengthsSmallHeading.replace(/%/g, " "),
          mainHeading: strengthsMainHeading ? strengthsMainHeading.replace(/%/g, " ") : "What Sets Us Apart",
          cards: strengthsCards.length > 0 ? strengthsCards : undefined,
        };
        console.log(`✓ Found Our Strengths section: ${strengthsMainHeading || "Our Strengths"} (${strengthsCards.length} cards)`);
      }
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
        propertiesSection,
        getInTouchSection,
        strengthsSection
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
      ...(scrapedContent.strengthsSection && {
        strengthsSection: {
          ...existingPage?.strengthsSection,
          ...scrapedContent.strengthsSection,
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

