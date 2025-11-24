import { StructureBuilder } from "sanity/structure";

export const structure = (Sapi: StructureBuilder) =>
  Sapi.list()
    .title("Content")
    .items([
      // Site SEO Settings
      Sapi.listItem()
        .id("siteSEOSettings")
        .title("Site SEO Settings")
        .child(
          Sapi.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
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

      // Header & Navigation Settings - Commented out until schema is created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .id("headerNavigation")
      //   .title("Header & Navigation")
      //   .child(
      //     Sapi.list()
      //       .title("Header & Navigation Settings")
      //       .items([
      //         Sapi.listItem()
      //           .id("headerSettings")
      //           .title("Header Settings")
      //           .child(
      //             Sapi.document()
      //               .schemaType("headerSettings")
      //               .documentId("headerSettings")
      //           ),
      //       ])
      //   ),

      // Footer Settings - Commented out until schema is created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .id("footerSettings")
      //   .title("Footer Settings")
      //   .child(
      //     Sapi.document()
      //       .schemaType("footerSettings")
      //       .documentId("footerSettings")
      //   ),

      Sapi.divider(),

      // Home Page → Sections
      Sapi.listItem()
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

              // Featured Properties Section
              Sapi.listItem()
                .title("Featured Properties Section")
                .child(
                  Sapi.document()
                    .schemaType("homeFeaturedPropertiesSection")
                    .documentId("homeFeaturedPropertiesSection")
                ),

              // Contact Us Section
              Sapi.listItem()
                .title("Contact Us Section")
                .child(
                  Sapi.document()
                    .schemaType("homeContactUsSection")
                    .documentId("homeContactUsSection")
                ),

              // Neighborhood Section
              Sapi.listItem()
                .title("Neighborhood Section")
                .child(
                  Sapi.document()
                    .schemaType("homeNeighborhoodSection")
                    .documentId("homeNeighborhoodSection")
                ),

              // Why Choose Us Section
              Sapi.listItem()
                .title("Why Choose Us Section")
                .child(
                  Sapi.document()
                    .schemaType("homeWhyChooseUsSection")
                    .documentId("homeWhyChooseUsSection")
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
            ])
        ),

      // Accommodation Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Accommodation Page")
      //   .child(...),

      // About Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("About Page")
      //   .child(...),

      // FAQ Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("FAQ Page")
      //   .child(...),

      // Gallery Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Gallery Page")
      //   .child(...),

      // Contact Page → Sections - Commented out until schemas are created
      // Sapi.divider(),
      // Sapi.listItem()
      //   .title("Contact Page")
      //   .child(...),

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
    ]);

