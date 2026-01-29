import { createClient } from "@sanity/client";
import { config } from "dotenv";
import * as fs from "fs";
import * as path from "path";
import blogsData from "../data/blogs.json";

// Load environment variables from .env file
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

// Helper function to generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Helper function to upload image to Sanity
async function uploadImageToSanity(imagePath: string): Promise<string | null> {
  try {
    // Remove leading slash if present and check if file exists in public folder
    const normalizedPath = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
    const publicPath = path.join(process.cwd(), "public", normalizedPath);
    
    if (!fs.existsSync(publicPath)) {
      console.warn(`Image not found: ${publicPath}`);
      return null;
    }

    const imageBuffer = fs.readFileSync(publicPath);
    const imageFilename = path.basename(imagePath);

    // Upload asset to Sanity
    const asset = await client.assets.upload("image", imageBuffer, {
      filename: imageFilename,
    });

    console.log(`✓ Uploaded image: ${imagePath} -> ${asset._id}`);
    return asset._id;
  } catch (error) {
    console.error(`Error uploading image ${imagePath}:`, error);
    return null;
  }
}

// Helper function to create image reference
function createImageReference(assetId: string) {
  return {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: assetId,
    },
  };
}

async function seedBlogs() {
  try {
    console.log("Starting blog seeding...");
    console.log(`Found ${blogsData.blogs.length} blogs to seed\n`);

    let successCount = 0;
    let errorCount = 0;

    for (const blog of blogsData.blogs) {
      try {
        const slug = generateSlug(blog.title);
        const docId = `blog-${slug}`;

        console.log(`\nProcessing: ${blog.title}`);
        console.log(`  Slug: ${slug}`);
        console.log(`  Document ID: ${docId}`);

        // Upload main image
        let mainImageRef = null;
        if (blog.image) {
          const mainImageAssetId = await uploadImageToSanity(blog.image);
          if (mainImageAssetId) {
            mainImageRef = createImageReference(mainImageAssetId);
          } else {
            console.warn(
              `  ⚠ Main image not uploaded. You'll need to upload it manually in Sanity Studio.`,
            );
          }
        }

        // Process content blocks
        const contentBlocks = [];
        for (const block of blog.content) {
          if (block.type === "heading") {
            contentBlocks.push({
              _type: "contentBlock",
              type: "heading",
              level: block.level || 1,
              text: block.text || "",
            });
          } else if (block.type === "paragraph") {
            contentBlocks.push({
              _type: "contentBlock",
              type: "paragraph",
              text: block.text || "",
            });
          } else if (block.type === "image") {
            // Upload content block image
            let imageRef = null;
            if (block.src) {
              const imageAssetId = await uploadImageToSanity(block.src);
              if (imageAssetId) {
                imageRef = createImageReference(imageAssetId);
              } else {
                console.warn(
                  `  ⚠ Content image not uploaded: ${block.src}. You'll need to upload it manually.`,
                );
              }
            }

            contentBlocks.push({
              _type: "contentBlock",
              type: "image",
              image: imageRef,
              alt: block.alt || "",
              caption: block.caption || "",
            });
          }
        }

        // Generate SEO defaults from blog data
        const seoMetaTitle = blog.title;
        const seoMetaDescription =
          blog.excerpt || `${blog.title} - Read more about this topic.`;

        // Create blog document
        const blogDocument: any = {
          _id: docId,
          _type: "blog",
          title: blog.title,
          slug: {
            _type: "slug",
            current: slug,
          },
          publishedAt: new Date().toISOString(),
          excerpt: blog.excerpt || "",
          content: contentBlocks,
          seo: {
            metaTitle: seoMetaTitle,
            metaDescription: seoMetaDescription.substring(0, 160),
            robotsIndex: "index",
            robotsFollow: "follow",
          },
        };

        // Only add mainImage if we successfully uploaded it
        if (mainImageRef) {
          blogDocument.mainImage = mainImageRef;
        }

        // Upsert the blog document
        await client.createOrReplace(blogDocument);

        console.log(`  ✓ Blog document created/updated successfully!`);
        successCount++;
      } catch (error) {
        console.error(`  ✗ Error processing blog "${blog.title}":`, error);
        errorCount++;
      }
    }

    console.log(`\n✅ Blog documents seeding completed!`);
    console.log(`  Successfully processed: ${successCount} blogs`);
    if (errorCount > 0) {
      console.log(`  Errors: ${errorCount} blogs`);
    }
    console.log(
      "\nNote: If any images failed to upload, you can upload them manually in Sanity Studio.",
    );

    // === BLOGS PAGE SEO & BANNER ===
    console.log("\nStarting Blogs page SEO & Banner seeding...");

    const bannerImagePath = "/blogs/banner-bg.webp";
    const bannerImageAssetId = await uploadImageToSanity(bannerImagePath);

    const metaDescription =
      "Explore the latest news, insights, and updates from PRA Developments about premium property projects, real estate trends, and more.";

    const seoStructuredData = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Our Blogs | PRA Developments",
        description: metaDescription,
        url: "https://pradevelopments.com.au/blogs",
      },
      null,
      2,
    );

    const blogsSeoData: any = {
      _id: "blogsSEOSettings",
      _type: "blogsSEOSettings",
      metaTitle: "Our Blogs | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.com.au/blogs",
      ogTitle: "Our Blogs | PRA Developments",
      ogDescription: metaDescription,
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    if (bannerImageAssetId) {
      blogsSeoData.ogImage = createImageReference(bannerImageAssetId);
      blogsSeoData.ogImageAltText = "PRA Developments Blogs Page Banner";
    }

    const blogsBannerData: any = {
      _id: "blogsBannerSection",
      _type: "blogsBannerSection",
      title: "Property & Townhouse Insights for Perth Buyers",
      introText:
        "Practical guides, market insights, and buyer education from PRA Developments — focused on Perth, with a strong emphasis on Belmont and surrounding suburbs.",
      breadcrumbLabel: "Blogs",
    };

    if (bannerImageAssetId) {
      blogsBannerData.backgroundImage = createImageReference(bannerImageAssetId);
    }

    const blogsCategoryFiltersData = {
      _id: "blogsCategoryFiltersSection",
      _type: "blogsCategoryFiltersSection",
      filters: [
        { _key: "all", label: "All Articles", value: "" },
        { _key: "first-home", label: "First‑Home Buyers", value: "first-home-buyers" },
        { _key: "townhouses", label: "Townhouses", value: "townhouses" },
        { _key: "belmont", label: "Belmont & Perth Locations", value: "belmont-perth-locations" },
        { _key: "off-plan", label: "Off‑the‑Plan", value: "off-the-plan" },
        { _key: "investment", label: "Investment & Market Insights", value: "investment-market-insights" },
      ],
    };

    const blogsFeaturedArticlesData = {
      _id: "blogsFeaturedArticlesSection",
      _type: "blogsFeaturedArticlesSection",
      title: "Featured Articles",
      articles: [
        {
          _key: "belmont",
          title: "Is Belmont a Good Suburb to Buy in Perth?",
          url: "/locations/belmont/",
        },
        {
          _key: "townhouse",
          title: "Townhouse vs House in Perth: What Should Buyers Choose?",
          url: "/perth-townhouse-developers/",
        },
        {
          _key: "off-plan",
          title: "Buying Off‑the‑Plan in Perth: Risks & Protections",
          url: "/buying-off-the-plan/",
        },
      ],
    };

    const blogsInternalCtaData = {
      _id: "blogsInternalCtaSection",
      _type: "blogsInternalCtaSection",
      title: "Looking for Homes in Belmont or Perth?",
      text: "Explore our current projects or speak with our team about available and upcoming homes.",
      primaryButtonLabel: "View Projects",
      primaryButtonUrl: "/properties",
      secondaryButtonLabel: "Contact PRA",
      secondaryButtonUrl: "/contact-us",
    };

    const blogsSidebarData = {
      _id: "blogsSidebarSection",
      _type: "blogsSidebarSection",
      popularArticlesTitle: "Popular Articles",
      popularArticles: [
        { _key: "1", title: "Is Belmont a Good Suburb to Buy in Perth?", url: "/locations/belmont/" },
        { _key: "2", title: "Townhouse vs House in Perth: What Should Buyers Choose?", url: "/perth-townhouse-developers/" },
        { _key: "3", title: "Buying Off‑the‑Plan in Perth: Risks & Protections", url: "/buying-off-the-plan/" },
        { _key: "4", title: "First‑Home Buyer Guide to Perth Property", url: "/blogs" },
        { _key: "5", title: "Belmont & Perth Suburbs: Where to Buy", url: "/properties" },
      ],
      quickLinksTitle: "Quick Links",
      quickLinks: [
        { _key: "1", label: "Perth Property Developers", url: "/properties" },
        { _key: "2", label: "Belmont Townhouses", url: "/properties" },
        { _key: "3", label: "Off‑the‑Plan Guide", url: "/how-we-build" },
        { _key: "4", label: "First‑Home Buyer Guide", url: "/properties" },
      ],
      leadMagnetTitle: "Download First‑Home Buyer Checklist (Perth)",
      leadMagnetButtonLabel: "Download Checklist",
      leadMagnetUrl: "/contact-us",
    };

    const blogsFooterCtaData = {
      _id: "blogsFooterCtaSection",
      _type: "blogsFooterCtaSection",
      heading: "Ready to Buy or Invest in Perth?",
      text: "Our team can help you understand pricing, availability and the right option for your situation.",
      buttonLabel: "Request Pricing & Availability",
      buttonUrl: "/contact-us",
    };

    await Promise.all([
      client.createOrReplace(blogsSeoData),
      client.createOrReplace(blogsBannerData),
      client.createOrReplace(blogsCategoryFiltersData as any),
      client.createOrReplace(blogsFeaturedArticlesData as any),
      client.createOrReplace(blogsInternalCtaData as any),
      client.createOrReplace(blogsSidebarData as any),
      client.createOrReplace(blogsFooterCtaData as any),
    ]);

    console.log("✅ Blogs page SEO, Banner, Category Filters, Featured Articles, Internal CTA, Sidebar & Footer CTA seeded successfully!");
  } catch (error) {
    console.error("Error seeding blogs:", error);
    process.exit(1);
  }
}

seedBlogs()
  .then(() => {
    console.log("\nBlog seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });

