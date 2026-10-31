import { StructureBuilder } from "sanity/structure";
import type { StructureResolverContext } from "sanity/structure";
import { formSubmissionsStructure } from "./structure/formSubmissionsStructure";

export const structure = (Sapi: StructureBuilder, context: StructureResolverContext) =>
  Sapi.list()
    .title("Content")
    .items([
      // Site SEO Settings
      Sapi.listItem()
        .id("siteSEOSettings")
        .title("Site SEO Settings")
        .child(
          Sapi.document().schemaType("siteSettings").documentId("siteSettings")
        ),

      Sapi.listItem()
        .id("sitemapSettings")
        .title("Sitemap Settings")
        .child(
          Sapi.document()
            .schemaType("sitemapSettings")
            .documentId("sitemap-settings")
        ),

      // Global SEO Settings - Commented out until schema is created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .id("globalSEOSettings")
      //   .title("Global SEO Settings")
      //   .child(
      //     Sapi.document()
      //       .schemaType("globalSEOSettings")
      //       .documentId("globalSEOSettings")
      //   ),

      // Header & Navigation Settings
      Sapi.divider(),
      Sapi.listItem()
        .id("headerSettings")
        .title("Header & Navigation Settings")
        .child(
          Sapi.document()
            .schemaType("headerSettings")
            .documentId("headerSettings")
        ),

      // Footer Settings
      Sapi.divider(),
      Sapi.listItem()
        .id("footerSettings")
        .title("Footer Settings")
        .child(
          Sapi.document()
            .schemaType("footerSettings")
            .documentId("footerSettings")
        ),

      Sapi.divider(),

      // Home Page → Sections
      Sapi.listItem()
        .id("homePage")
        .title("Home Page")
        .child(
          Sapi.list()
            .title("Home Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("homeSEOSettings")
                    .documentId("homeSEOSettings")
                ),

              Sapi.divider(),

              // Hero Section
              Sapi.listItem()
                .title("Hero Section")
                .child(
                  Sapi.document()
                    .schemaType("homeHeroSection")
                    .documentId("homeHeroSection")
                ),

              // Welcome Section
              Sapi.listItem()
                .title("Welcome Section")
                .child(
                  Sapi.document()
                    .schemaType("homeWelcomeSection")
                    .documentId("homeWelcomeSection")
                ),

              // What We Do Section
              Sapi.listItem()
                .title("What We Do Section")
                .child(
                  Sapi.document()
                    .schemaType("whatWeDoSection")
                    .documentId("whatWeDoSection")
                ),

              // Cost Value Interest Section
              Sapi.listItem()
                .title("Cost Value Interest Section")
                .child(
                  Sapi.document()
                    .schemaType("homeCostValueInterestSection")
                    .documentId("homeCostValueInterestSection")
                ),

              // Properties Section
              Sapi.listItem()
                .title("Properties Section")
                .child(
                  Sapi.document()
                    .schemaType("homePropertiesSection")
                    .documentId("homePropertiesSection")
                ),

              // Home Contact Section
              Sapi.listItem()
                .title("Home Contact Section")
                .child(
                  Sapi.document()
                    .schemaType("homeContactSection")
                    .documentId("homeContactSection")
                ),

              // Building Philosophy Section
              Sapi.listItem()
                .title("Building Philosophy Section")
                .child(
                  Sapi.document()
                    .schemaType("buildingPhilosophySection")
                    .documentId("buildingPhilosophySection")
                ),

              // Buyer Pathways Section
              Sapi.listItem()
                .title("Buyer Pathways Section")
                .child(
                  Sapi.document()
                    .schemaType("homeBuyerPathwaysSection")
                    .documentId("homeBuyerPathwaysSection")
                ),

              // Standard Inclusions Section (images for home + developer pages)
              Sapi.listItem()
                .title("Standard Inclusions (images editable here)")
                .child(
                  Sapi.document()
                    .schemaType("homeStandardInclusionsSection")
                    .documentId("homeStandardInclusionsSection")
                ),

              // Off-the-Plan Confidence Section (Home + Developer Pages image)
              Sapi.listItem()
                .title("Off-the-Plan Confidence (image for all developer pages)")
                .child(
                  Sapi.document()
                    .schemaType("homeOffPlanConfidenceSection")
                    .documentId("homeOffPlanConfidenceSection")
                ),

              // How We Work Section
              Sapi.listItem()
                .title("How We Work Section")
                .child(
                  Sapi.document()
                    .schemaType("homeHowWeWorkSection")
                    .documentId("homeHowWeWorkSection")
                ),

              // Why Choose Us Section
              Sapi.listItem()
                .title("Why Choose Us Section")
                .child(
                  Sapi.document()
                    .schemaType("homeWhyChooseUsSection")
                    .documentId("homeWhyChooseUsSection")
                ),

              // Neighborhood Section
              Sapi.listItem()
                .id("neighborhoodSection")
                .title("Neighborhood Section")
                .child(
                  Sapi.document()
                    .schemaType("homeNeighborhoodSection")
                    .documentId("homeNeighborhoodSection")
                ),

              // Marquee Section
              Sapi.listItem()
                .title("Marquee Section")
                .child(
                  Sapi.document()
                    .schemaType("homeMarqueeSection")
                    .documentId("homeMarqueeSection")
                ),

              // About Us Section
              Sapi.listItem()
                .title("About Us Section")
                .child(
                  Sapi.document()
                    .schemaType("homeAboutUsSection")
                    .documentId("homeAboutUsSection")
                ),

              // Testimonials Section
              Sapi.listItem()
                .title("Testimonials Section")
                .child(
                  Sapi.document()
                    .schemaType("homeTestimonialsSection")
                    .documentId("homeTestimonialsSection")
                ),

              // Latest Blogs Section
              Sapi.listItem()
                .title("Latest Blogs Section")
                .child(
                  Sapi.document()
                    .schemaType("homeLatestBlogsSection")
                    .documentId("homeLatestBlogsSection")
                ),

              // FAQ Section
              Sapi.listItem()
                .title("FAQ Section")
                .child(
                  Sapi.document()
                    .schemaType("homeFAQSection")
                    .documentId("homeFAQSection")
                ),

              // Get In Touch Section
              Sapi.listItem()
                .title("Get In Touch Section")
                .child(
                  Sapi.document()
                    .schemaType("homeGetInTouchSection")
                    .documentId("homeGetInTouchSection")
                ),

              // Contact Us Section (Sales & Developer Pages)
              Sapi.listItem()
                .title("Contact Us Carousel (Sales & Developer Pages)")
                .child(
                  Sapi.document()
                    .schemaType("homeContactUsSection")
                    .documentId("homeContactUsSection")
                ),
            ])
        ),

      // Accommodation Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Accommodation Page")
      //   .child(...),

      // About Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("About Page")
        .child(
          Sapi.list()
            .title("About Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("aboutSEOSettings")
                    .documentId("aboutSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("aboutBannerSection")
                    .documentId("aboutBannerSection")
                ),

              // Two Image Section
              Sapi.listItem()
                .title("Two Image Section")
                .child(
                  Sapi.document()
                    .schemaType("aboutTwoImageSection")
                    .documentId("aboutTwoImageSection")
                ),

              // Content Section
              Sapi.listItem()
                .title("Content Section")
                .child(
                  Sapi.document()
                    .schemaType("aboutContentSection")
                    .documentId("aboutContentSection")
                ),

              // Sales Process Section
              Sapi.listItem()
                .title("Sales Process Section")
                .child(
                  Sapi.document()
                    .schemaType("aboutSalesProcessSection")
                    .documentId("aboutSalesProcessSection")
                ),

              // Our Promise Section
              Sapi.listItem()
                .title("Our Promise Section")
                .child(
                  Sapi.document()
                    .schemaType("aboutPromiseSection")
                    .documentId("aboutPromiseSection")
                ),
            ])
        ),

      // Meet The Team Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Meet The Team Page")
        .child(
          Sapi.list()
            .title("Meet The Team Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("teamSEOSettings")
                    .documentId("teamSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("teamBannerSection")
                    .documentId("teamBannerSection")
                ),

              // Executive Team Section
              Sapi.listItem()
                .title("Executive Team Section")
                .child(
                  Sapi.document()
                    .schemaType("teamExecutiveTeamSection")
                    .documentId("teamExecutiveTeamSection")
                ),
            ])
        ),

      // Media Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Media Page")
        .child(
          Sapi.list()
            .title("Media Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("mediaSEOSettings")
                    .documentId("mediaSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("mediaBannerSection")
                    .documentId("mediaBannerSection")
                ),

              // Media Cards Section
              Sapi.listItem()
                .title("Media Cards Section")
                .child(
                  Sapi.document()
                    .schemaType("mediaCardsSection")
                    .documentId("mediaCardsSection")
                ),

              // Featured Article Section
              Sapi.listItem()
                .title("Featured Article Section")
                .child(
                  Sapi.document()
                    .schemaType("mediaFeaturedArticleSection")
                    .documentId("mediaFeaturedArticleSection")
                ),
            ])
        ),

      // Work With Us Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Work With Us Page")
        .child(
          Sapi.list()
            .title("Work With Us Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("workWithUsSEOSettings")
                    .documentId("workWithUsSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("workWithUsBannerSection")
                    .documentId("workWithUsBannerSection")
                ),

              // Why Work With Us Section
              Sapi.listItem()
                .title("Why Work With Us Section")
                .child(
                  Sapi.document()
                    .schemaType("workWithUsWhyWorkWithUsSection")
                    .documentId("workWithUsWhyWorkWithUsSection")
                ),

              // Become Contractor Section
              Sapi.listItem()
                .title("Become Contractor Section")
                .child(
                  Sapi.document()
                    .schemaType("workWithUsBecomeContractorSection")
                    .documentId("workWithUsBecomeContractorSection")
                ),

              // Raising The Bar Section
              Sapi.listItem()
                .title("Raising The Bar Section")
                .child(
                  Sapi.document()
                    .schemaType("workWithUsRaisingTheBarSection")
                    .documentId("workWithUsRaisingTheBarSection")
                ),
            ])
        ),

      // Investors Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Investors Page")
        .child(
          Sapi.list()
            .title("Investors Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("investorsSEOSettings")
                    .documentId("investorsSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsBannerSection")
                    .documentId("investorsBannerSection")
                ),

              // Hero Section
              Sapi.listItem()
                .title("Hero Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsHeroSection")
                    .documentId("investorsHeroSection")
                ),

              // Investment Opportunities Section
              Sapi.listItem()
                .title("Investment Opportunities Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsOpportunitiesSection")
                    .documentId("investorsOpportunitiesSection")
                ),

              // Why Invest Section
              Sapi.listItem()
                .title("Why Invest Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsWhyInvestSection")
                    .documentId("investorsWhyInvestSection")
                ),

              // How It Works Section
              Sapi.listItem()
                .title("How It Works Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsHowItWorksSection")
                    .documentId("investorsHowItWorksSection")
                ),

              // Who This Investment Is For Section
              Sapi.listItem()
                .title("Who This Investment Is For Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsWhoInvestmentForSection")
                    .documentId("investorsWhoInvestmentForSection")
                ),

              // Development Approach Section
              Sapi.listItem()
                .title("Development Approach Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsDevelopmentApproachSection")
                    .documentId("investorsDevelopmentApproachSection")
                ),

              // Risk Management Section
              Sapi.listItem()
                .title("Risk Management & Transparency Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsRiskManagementSection")
                    .documentId("investorsRiskManagementSection")
                ),

              // FAQ Section
              Sapi.listItem()
                .title("FAQ Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsFAQSection")
                    .documentId("investorsFAQSection")
                ),

              // Testimonials Section
              Sapi.listItem()
                .title("What Our Partners Say (Testimonials)")
                .child(
                  Sapi.document()
                    .schemaType("investorsTestimonialsSection")
                    .documentId("investorsTestimonialsSection")
                ),

              // Let's Build Value Together Section
              Sapi.listItem()
                .title("Let's Build Value Together Section")
                .child(
                  Sapi.document()
                    .schemaType("investorsBuildValueSection")
                    .documentId("investorsBuildValueSection")
                ),
            ])
        ),

      // How We Build Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("How We Build Page")
        .child(
          Sapi.list()
            .title("How We Build Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("howWeBuildSEOSettings")
                    .documentId("howWeBuildSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("howWeBuildBannerSection")
                    .documentId("howWeBuildBannerSection")
                ),

              // Building Process Section
              Sapi.listItem()
                .title("Building Process Section")
                .child(
                  Sapi.document()
                    .schemaType("howWeBuildBuildingProcessSection")
                    .documentId("howWeBuildBuildingProcessSection")
                ),

              // Phases Section
              Sapi.listItem()
                .title("Phases Section")
                .child(
                  Sapi.document()
                    .schemaType("howWeBuildPhasesSection")
                    .documentId("howWeBuildPhasesSection")
                ),

              // Ready to Make the Shift CTA Section
              Sapi.listItem()
                .title("Ready to Make the Shift CTA Section")
                .child(
                  Sapi.document()
                    .schemaType("howWeBuildCTASection")
                    .documentId("howWeBuildCTASection")
                ),
            ])
        ),

      // Sell Your Land Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Sell Your Land Page")
        .child(
          Sapi.list()
            .title("Sell Your Land Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("sellYourLandSEOSettings")
                    .documentId("sellYourLandSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("sellYourLandBannerSection")
                    .documentId("sellYourLandBannerSection")
                ),

              // Main Content Section
              Sapi.listItem()
                .title("Main Content Section")
                .child(
                  Sapi.document()
                    .schemaType("sellYourLandMainContentSection")
                    .documentId("sellYourLandMainContentSection")
                ),

              // How It Works Section
              Sapi.listItem()
                .title("How It Works Section")
                .child(
                  Sapi.document()
                    .schemaType("sellYourLandHowItWorksSection")
                    .documentId("sellYourLandHowItWorksSection")
                ),

              // Contact Form Section
              Sapi.listItem()
                .title("Contact Form Section")
                .child(
                  Sapi.document()
                    .schemaType("sellYourLandContactFormSection")
                    .documentId("sellYourLandContactFormSection")
                ),
            ])
        ),

      // Blogs Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .id("blogsPage")
        .title("Blogs Page")
        .child(
          Sapi.list()
            .title("Blogs Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("blogsSEOSettings")
                    .documentId("blogsSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("blogsBannerSection")
                    .documentId("blogsBannerSection")
                ),

              Sapi.divider(),

              // Category Filters (sticky filter bar labels — edit here)
              Sapi.listItem()
                .title("Category Filters")
                .child(
                  Sapi.document()
                    .schemaType("blogsCategoryFiltersSection")
                    .documentId("blogsCategoryFiltersSection")
                ),

              Sapi.divider(),

              // Featured Articles (3 large pinned cards at top)
              Sapi.listItem()
                .title("Featured Articles")
                .child(
                  Sapi.document()
                    .schemaType("blogsFeaturedArticlesSection")
                    .documentId("blogsFeaturedArticlesSection")
                ),

              Sapi.divider(),

              // Internal CTA Block (mid-page)
              Sapi.listItem()
                .title("Internal CTA Block")
                .child(
                  Sapi.document()
                    .schemaType("blogsInternalCtaSection")
                    .documentId("blogsInternalCtaSection")
                ),

              Sapi.divider(),

              // Blog Sidebar (desktop) / Inline (mobile)
              Sapi.listItem()
                .title("Blog Sidebar")
                .child(
                  Sapi.document()
                    .schemaType("blogsSidebarSection")
                    .documentId("blogsSidebarSection")
                ),

              Sapi.divider(),

              // Blog Footer CTA (strong)
              Sapi.listItem()
                .title("Blog Footer CTA")
                .child(
                  Sapi.document()
                    .schemaType("blogsFooterCtaSection")
                    .documentId("blogsFooterCtaSection")
                ),

              Sapi.divider(),

              // Blog Posts
              Sapi.listItem()
                .id("blogPosts")
                .title("Blog Posts")
                .schemaType("blog")
                .child(Sapi.documentTypeList("blog").title("Blog Posts")),
            ])
        ),

      // Resources Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Resources Page")
        .child(
          Sapi.list()
            .title("Resources Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("resourcesSEOSettings")
                    .documentId("resourcesSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("resourcesBannerSection")
                    .documentId("resourcesBannerSection")
                ),

              // Content Section
              Sapi.listItem()
                .title("Content Section")
                .child(
                  Sapi.document()
                    .schemaType("resourcesContentSection")
                    .documentId("resourcesContentSection")
                ),
            ])
        ),

      // Accessibility Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Accessibility Page")
        .child(
          Sapi.list()
            .title("Accessibility Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("accessibilitySEOSettings")
                    .documentId("accessibilitySEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("accessibilityBannerSection")
                    .documentId("accessibilityBannerSection")
                ),

              // Content Section
              Sapi.listItem()
                .title("Content Section")
                .child(
                  Sapi.document()
                    .schemaType("accessibilityContentSection")
                    .documentId("accessibilityContentSection")
                ),
            ])
        ),

      // Warranties & Guarantees Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Warranties & Guarantees Page")
        .child(
          Sapi.list()
            .title("Warranties & Guarantees Page Sections")
            .items([
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("warrantiesGuaranteesSEOSettings")
                    .documentId("warrantiesGuaranteesSEOSettings")
                ),
              Sapi.divider(),
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("warrantiesGuaranteesBannerSection")
                    .documentId("warrantiesGuaranteesBannerSection")
                ),
              Sapi.listItem()
                .title("Content Section")
                .child(
                  Sapi.document()
                    .schemaType("warrantiesGuaranteesContentSection")
                    .documentId("warrantiesGuaranteesContentSection")
                ),
            ])
        ),

      // Legal Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Legal Page")
        .child(
          Sapi.list()
            .title("Legal Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("legalSEOSettings")
                    .documentId("legalSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("legalBannerSection")
                    .documentId("legalBannerSection")
                ),

              // Content Section
              Sapi.listItem()
                .title("Content Section")
                .child(
                  Sapi.document()
                    .schemaType("legalContentSection")
                    .documentId("legalContentSection")
                ),
            ])
        ),

      // Privacy Policy Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Privacy Policy Page")
        .child(
          Sapi.list()
            .title("Privacy Policy Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("privacyPolicySEOSettings")
                    .documentId("privacyPolicySEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("privacyPolicyBannerSection")
                    .documentId("privacyPolicyBannerSection")
                ),

              // Content Section
              Sapi.listItem()
                .title("Content Section")
                .child(
                  Sapi.document()
                    .schemaType("privacyPolicyContentSection")
                    .documentId("privacyPolicyContentSection")
                ),
            ])
        ),

      // Developer Pages → perth-townhouse-developers, perth-homes-developers, belmont-property-developers, etc.
      Sapi.divider(),
      Sapi.listItem()
        .id("developer-pages")
        .title("Developer Pages")
        .schemaType("seoAndOtherPages")
        .child(
          Sapi.documentList()
            .title("Developer Pages")
            .schemaType("seoAndOtherPages")
            .filter('_type == "seoAndOtherPages" && pageVariant == "developer"')
            .defaultOrdering([
              { field: "bannerSection.heading", direction: "asc" },
            ])
            .initialValueTemplates([
              Sapi.initialValueTemplateItem("seo-developer-page"),
            ])
        ),

      // Sales Pages → perth-1-bedroom-properties, perth-2-bedroom-properties, etc.
      Sapi.listItem()
        .id("sales-pages")
        .title("Sales Pages")
        .schemaType("seoAndOtherPages")
        .child(
          Sapi.documentList()
            .title("Sales Pages")
            .schemaType("seoAndOtherPages")
            .filter('_type == "seoAndOtherPages" && pageVariant == "forSale"')
            .defaultOrdering([{ field: "slug.current", direction: "asc" }])
            .initialValueTemplates([
              Sapi.initialValueTemplateItem("seo-sales-page"),
            ])
        ),

      // SEO and Other Pages → Other SEO pages (not developer, not for-sale)
      Sapi.listItem()
        .id("seo-and-other-pages")
        .title("SEO and Other Pages")
        .schemaType("seoAndOtherPages")
        .child(
          Sapi.documentList()
            .title("SEO and Other Pages")
            .schemaType("seoAndOtherPages")
            .filter(
              '_type == "seoAndOtherPages" && pageVariant != "developer" && pageVariant != "forSale"'
            )
            .defaultOrdering([{ field: "slug.current", direction: "asc" }])
        ),

      // Properties Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Properties Page")
        .child(
          Sapi.list()
            .title("Properties Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("propertiesSEOSettings")
                    .documentId("propertiesSEOSettings")
                ),

              Sapi.divider(),

              // Hero Section
              Sapi.listItem()
                .title("Hero Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesHeroSection")
                    .documentId("propertiesHeroSection")
                ),

              // Intro Section
              Sapi.listItem()
                .title("Intro Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesIntroSection")
                    .documentId("propertiesIntroSection")
                ),

              // Belmont Focus Section
              Sapi.listItem()
                .title("Belmont Focus Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesBelmontFocusSection")
                    .documentId("propertiesBelmontFocusSection")
                ),

              // Property Types Explainer Section
              Sapi.listItem()
                .title("Property Types Explainer Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesTypesExplainerSection")
                    .documentId("propertiesTypesExplainerSection")
                ),

              // Off-Plan & Turnkey Section
              Sapi.listItem()
                .title("Off-Plan & Turnkey Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesOffPlanTurnkeySection")
                    .documentId("propertiesOffPlanTurnkeySection")
                ),

              // Buyer Pathways Section
              Sapi.listItem()
                .title("Buyer Pathways Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesBuyerPathwaysSection")
                    .documentId("propertiesBuyerPathwaysSection")
                ),

              // FAQs Section
              Sapi.listItem()
                .title("FAQs Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesFAQsSection")
                    .documentId("propertiesFAQsSection")
                ),

              // Final CTA Section
              Sapi.listItem()
                .title("Final CTA Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesFinalCTASection")
                    .documentId("propertiesFinalCTASection")
                ),

              // Inquire Section (property detail pages)
              Sapi.listItem()
                .title("Inquire Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesInquireSection")
                    .documentId("propertiesInquireSection")
                ),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("propertiesBannerSection")
                    .documentId("propertiesBannerSection")
                ),
            ])
        ),

      // Portfolio Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Portfolio Page")
        .child(
          Sapi.list()
            .title("Portfolio Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("portfolioSEOSettings")
                    .documentId("portfolioSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("portfolioBannerSection")
                    .documentId("portfolioBannerSection")
                ),
            ])
        ),

      // Properties → Individual Property Pages
      Sapi.divider(),
      Sapi.listItem()
        .title("Properties")
        .schemaType("property")
        .child(Sapi.documentTypeList("property").title("Property Pages")),

      // FAQ Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .id("faqPage")
        .title("FAQ Page")
        .child(
          Sapi.list()
            .title("FAQ Page Sections")
            .items([
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("faqPageSEOSettings")
                    .documentId("faqPageSEOSettings")
                ),
              Sapi.divider(),
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("faqPageBannerSection")
                    .documentId("faqPageBannerSection")
                ),
              Sapi.listItem()
                .title("Content Section (FAQ List)")
                .child(
                  Sapi.document()
                    .schemaType("faqPageContentSection")
                    .documentId("faqPageContentSection")
                ),
            ])
        ),

      // Gallery Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Gallery Page")
      //   .child(...),

      // Contact Us Page → Sections
      Sapi.divider(),
      Sapi.listItem()
        .title("Contact Us Page")
        .child(
          Sapi.list()
            .title("Contact Us Page Sections")
            .items([
              // SEO Settings
              Sapi.listItem()
                .title("SEO Settings")
                .child(
                  Sapi.document()
                    .schemaType("contactUsSEOSettings")
                    .documentId("contactUsSEOSettings")
                ),

              Sapi.divider(),

              // Banner Section
              Sapi.listItem()
                .title("Banner Section")
                .child(
                  Sapi.document()
                    .schemaType("contactUsBannerSection")
                    .documentId("contactUsBannerSection")
                ),

              // Form Section
              Sapi.listItem()
                .title("Form Section")
                .child(
                  Sapi.document()
                    .schemaType("contactUsFormSection")
                    .documentId("contactUsFormSection")
                ),

              // Contact Information Section
              Sapi.listItem()
                .title("Contact Information Section")
                .child(
                  Sapi.document()
                    .schemaType("contactUsInfoSection")
                    .documentId("contactUsInfoSection")
                ),

              // Map Section
              Sapi.listItem()
                .title("Map Section")
                .child(
                  Sapi.document()
                    .schemaType("contactUsMapSection")
                    .documentId("contactUsMapSection")
                ),
            ])
        ),

      // Commercial Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Commercial Page")
      //   .child(...),

      // Explore Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Explore Page")
      //   .child(...),

      // Blog Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Blog Page")
      //   .child(...),

      // Finance Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Finance Page")
      //   .child(...),

      // Privacy Policy Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Privacy Policy Page")
      //   .child(...),

      // Terms and Conditions Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Terms and Conditions Page")
      //   .child(...),

      // Products - Commented out until schema is created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Products")
      //   .schemaType("product")
      //   .child(Sapi.documentTypeList("product").title("Products")),

      // Blogs - Commented out until schema is created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Blogs")
      //   .schemaType("blog")
      //   .child(Sapi.documentTypeList("blog").title("Blog Posts")),
      formSubmissionsStructure(Sapi, context),
    ]);
