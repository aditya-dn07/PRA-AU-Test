import SkipLink from "@/components/SkipLink";
import HeaderSettingsProvider from "@/components/HeaderSettingsProvider";
import StickyEnquiryCTA from "@/components/StickyEnquiryCTA";
import { getHeaderSettings } from "@/lib/header-settings";
import { getFooterSettings } from "@/lib/footer-settings";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { getSiteSettings } from "@/lib/site-settings";
import { getSanityImageUrl } from "@/lib/sanity-image";
import HeadScripts from "@/components/SEO/HeadScripts";
import BodyScripts from "@/components/SEO/BodyScripts";
import { offPlanPreviewEnabled } from "@/lib/off-plan-preview";
import FooterWrapper from "@/components/FooterWrapper";
import { parseRawHTMLForMetadata } from "@/lib/parse-raw-html";
import { headers } from "next/headers";
import {
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_TWITTER_SITE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo-defaults";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const dynamic = "force-dynamic";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Sentient font family
const sentient = localFont({
  src: [
    {
      path: "../public/fonts/Sentient/Sentient-Extralight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-ExtralightItalic.otf",
      weight: "200",
      style: "italic",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/Sentient/Sentient-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Sentient/Sentient-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-sentient",
});

// URWGothic font family
const urwGothic = localFont({
  src: [
    {
      path: "../public/fonts/URWGothic/URWGothic-Book.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/URWGothic/URWGothic-BookOblique.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/URWGothic/URWGothic-Demi.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/URWGothic/URWGothic-DemiOblique.ttf",
      weight: "600",
      style: "italic",
    },
  ],
  variable: "--font-urw-gothic",
});

type JsonLdNode = Record<string, unknown>;

function plainText(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  if (!Array.isArray(value)) return undefined;

  const text = value
    .flatMap((block) =>
      block && typeof block === "object" && "children" in block
        ? (block.children as unknown[])
        : []
    )
    .map((child) =>
      child && typeof child === "object" && "text" in child
        ? String(child.text)
        : ""
    )
    .filter(Boolean)
    .join(" ")
    .trim();

  return text || undefined;
}

function schemaNodes(value: unknown): JsonLdNode[] {
  if (Array.isArray(value)) {
    return value.flatMap(schemaNodes);
  }
  if (!value || typeof value !== "object") return [];

  const node = value as JsonLdNode;
  return Array.isArray(node["@graph"])
    ? (node["@graph"] as unknown[]).flatMap(schemaNodes)
    : [node];
}

function hasSchemaType(node: JsonLdNode, type: string): boolean {
  const value = node["@type"];
  return value === type || (Array.isArray(value) && value.includes(type));
}

export async function generateMetadata(): Promise<Metadata> {
  const siteSettings = await getSiteSettings();

  // Default values
  const defaultTitle = "Property Developers in Perth | PRA Developments";
  const defaultDescription =
    "Welcome to PRA Developments, a dynamic, family-owned real estate development firm operating in Perth, Australia. Founded by Ali and his two sons, Paiman and Arman, our trio combines a wealth of entrepreneurial experience with a shared passion for delivering the best real estate experiences possible. With a background of owning and managing several successful businesses overseas, we bring a global perspective and deep expertise to every project we undertake.";

  const title = siteSettings?.title || defaultTitle;
  const description = plainText(siteSettings?.description) || defaultDescription;
  const keywords = siteSettings?.keywords || [];
  const ogImageUrl = siteSettings?.ogImage
    ? getSanityImageUrl(siteSettings.ogImage)
    : DEFAULT_SOCIAL_IMAGE.url;
  const siteIconUrl = siteSettings?.siteIcon
    ? getSanityImageUrl(siteSettings.siteIcon)
    : undefined;

  // Build icons array
  const icons: Metadata["icons"] = {};
  if (siteIconUrl) {
    icons.icon = [{ url: siteIconUrl }];
    icons.apple = [{ url: siteIconUrl }];
  } else {
    // Fallback to default favicons
    icons.icon = [
      {
        url: "/favicon/favicon-pra-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon/favicon-pra-180x180.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        url: "/favicon/favicon-pra-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/favicon/favicon-pra-270x270.png",
        sizes: "270x270",
        type: "image/png",
      },
    ];
    icons.apple = [
      {
        url: "/favicon/favicon-pra-180x180.png",
        sizes: "180x180",
        type: "image/png",
      },
    ];
  }

  // Get base URL for Open Graph
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";

  // Parse rawHeader HTML to extract meta tags
  const rawHeader =
    siteSettings?.rawHeader && typeof siteSettings.rawHeader === "string"
      ? siteSettings.rawHeader
      : typeof siteSettings?.rawHeader === "object" &&
          siteSettings?.rawHeader !== null &&
          "code" in siteSettings.rawHeader &&
          siteSettings.rawHeader.code
        ? siteSettings.rawHeader.code
        : undefined;

  const rawHTMLMetadata = rawHeader
    ? parseRawHTMLForMetadata(rawHeader)
    : {};

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: keywords.length > 0 ? keywords.join(", ") : undefined,
    robots: (() => {
      // Default to noindex until explicitly set to index in Sanity
      if (!siteSettings?.searchEngineVisibility) {
        return { index: false, follow: true };
      }
      return {
        index: siteSettings.searchEngineVisibility.includes("index"),
        follow: siteSettings.searchEngineVisibility.includes("follow"),
      };
    })(),
    openGraph: {
      locale: "en_AU",
      title,
      description,
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              alt: siteSettings?.ogImage?.alt || title,
            },
          ]
        : undefined,
      url: baseUrl,
      type: "website",
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImageUrl ? [ogImageUrl] : undefined,
      site: siteSettings?.twitterSite || DEFAULT_TWITTER_SITE,
    },
    icons,
    ...rawHTMLMetadata,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [siteSettings, headerSettings, footerSettings] = await Promise.all([
    getSiteSettings(), getHeaderSettings(), getFooterSettings(),
  ]);
  let structuredData: unknown = null;
  if (
    siteSettings?.structuredData &&
    typeof siteSettings.structuredData === "string"
  ) {
    try {
      // Check if the string looks like JSON (starts with { or [)
      const trimmed = siteSettings.structuredData.trim();
      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        structuredData = JSON.parse(siteSettings.structuredData);
      }
    } catch (error) {
      console.error("Error parsing structured data:", error);
      // structuredData remains null if parsing fails
    }
  }

  const rawHeader =
    siteSettings?.rawHeader && typeof siteSettings.rawHeader === "string"
      ? siteSettings.rawHeader
      : typeof siteSettings?.rawHeader === "object" &&
          siteSettings?.rawHeader !== null &&
          "code" in siteSettings.rawHeader &&
          siteSettings.rawHeader.code
        ? siteSettings.rawHeader.code
        : undefined;

  const gtmBodyScript =
    siteSettings?.gtmBodyScript &&
    typeof siteSettings.gtmBodyScript === "string"
      ? siteSettings.gtmBodyScript
      : typeof siteSettings?.gtmBodyScript === "object" &&
          siteSettings?.gtmBodyScript !== null &&
          "code" in siteSettings.gtmBodyScript &&
          siteSettings.gtmBodyScript.code
        ? siteSettings.gtmBodyScript.code
        : undefined;

  const requestHeaders = await headers();
  const pathname = requestHeaders.get("x-pathname") || "/";
  const isStudioRoute =
  pathname.startsWith("/structure") || pathname.startsWith("/studio");
  const pageUrl = new URL(pathname, SITE_URL).toString();
  const customNodes = schemaNodes(structuredData);
  const customWebsite = customNodes.find((node) =>
    hasSchemaType(node, "WebSite")
  );
  const customWebPage = customNodes.find((node) =>
    hasSchemaType(node, "WebPage")
  );

  const websiteSchema: JsonLdNode = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: "en-AU",
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...customWebsite,
  };

  const webPageSchema: JsonLdNode = {
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    inLanguage: "en-AU",
    ...customWebPage,
  };

  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      ...customNodes.filter(
        (node) =>
          !hasSchemaType(node, "WebSite") &&
          !hasSchemaType(node, "WebPage")
      ),
      websiteSchema,
      webPageSchema,
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          id="default-website-webpage-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(defaultStructuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${sentient.variable} ${urwGothic.variable} antialiased`}
      >
        <SkipLink />
        <HeadScripts rawHeader={rawHeader} />
        <BodyScripts gtmBodyScript={gtmBodyScript} />
        <HeaderSettingsProvider settings={headerSettings}>
          <main id="main-content" tabIndex={-1}>{children}</main>
          <FooterWrapper footerData={footerSettings} showOffPlanPreview={offPlanPreviewEnabled()} />
          {!isStudioRoute && <StickyEnquiryCTA />}
        </HeaderSettingsProvider>
      </body>
    </html>
  );
}
