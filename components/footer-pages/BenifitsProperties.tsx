import Image from "next/image";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";

interface StrengthsCard {
  icon?: string;
  title?: string;
  description?: string;
}

interface BenefitsPropertiesProps {
  smallHeading?: string;
  mainHeading?: string;
  /** Optional intro paragraph below main heading (e.g. Our Perth townhouses are ideal for:) */
  bodyText?: string;
  cards?: Array<{
    title?: string;
    description?: string;
    icon?: string;
  }>;
  /** CTA button text (editable from Sanity) */
  ctaLabel?: string;
  /** CTA button URL (editable from Sanity) */
  ctaUrl?: string;
}

// Function to sanitize text and remove any JavaScript code
const sanitizeText = (text: string | undefined): string => {
  if (!text) return "";

  // Remove script tags and their content
  let sanitized = text.replace(
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    ""
  );

  // Remove any JavaScript event handlers
  sanitized = sanitized.replace(/on\w+\s*=\s*["'][^"']*["']/gi, "");

  // Remove any JavaScript: protocol
  sanitized = sanitized.replace(/javascript:/gi, "");

  // Remove any HTML tags but keep the text content
  sanitized = sanitized.replace(/<[^>]*>/g, "");

  // Decode HTML entities
  sanitized = sanitized
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

  // If the text looks like it contains JavaScript code (starts with function, class, var, let, const, etc.), return empty
  // Make pattern more specific to avoid false positives with normal English text
  // Only match if followed by JavaScript syntax patterns (parentheses, semicolons, etc.)
  const jsPatterns =
    /^(function\s*\(|class\s+\w+|var\s+\w+|let\s+\w+|const\s+\w+|if\s*\(|for\s*\(|while\s*\(|switch\s*\(|case\s+|return\s+|import\s+|export\s+|window\.|document\.|console\.)/i;
  if (jsPatterns.test(sanitized.trim())) {
    return "";
  }

  // If text is too long (likely JavaScript code), return empty
  if (sanitized.length > 500) {
    return "";
  }

  return sanitized.trim();
};

const BenefitsNewDevelopments = (
  {
    smallHeading,
    mainHeading,
    bodyText,
    cards,
    ctaLabel = "Contact Us",
    ctaUrl = "/contact-us",
  }: BenefitsPropertiesProps = {} as BenefitsPropertiesProps
) => {
  const defaultBenefits: StrengthsCard[] = [
    {
      icon: "inline",
      title: "Australian Owned",
      description:
        "We take pride in our Australian-owned heritage. That is why we blend tradition with contemporary design, offering ultimate comfort with our premium Properties in Perth.",
    },
    {
      icon: "/footer/icons2/2.svg",
      title: "Modern Design",
      description:
        "Our Properties for Sale in Perth feature sleek designs, premium amenities, and spacious interiors with trending colours and finishes, all in vibrant, sought-after locations.",
    },
    {
      icon: "/footer/icons2/3.svg",
      title: "Unparalleled Quality",
      description:
        "The quality of our Perth Properties for Sale can be felt in every detail. By sourcing the finest materials for a strong foundation, we provide premium living spaces designed for the life you want.",
    },
    {
      icon: "/footer/icons2/4.svg",
      title: "Expertise",
      description:
        "Our team at PRA Developments ensures clear communication, expert guidance, and seamless knowledge transfer about materials and land size, helping turn your vision into reality.",
    },
    {
      icon: "/footer/icons2/5.svg",
      title: "Curated Assistance",
      description:
        "Our streamlined process, keeps you informed and connected at all times, making buying Properties for Sale in Perth effortless with our extensive network at your service.",
    },
    {
      icon: "/footer/icons2/6.svg",
      title: "Competitive Prices",
      description:
        "Buy our Properties in Perth and enjoy exceptional value. Enhance your lifestyle as we provide competitive prices in prime locations, without compromising on quality.",
    },
  ];

  // Create a map of default icons by title for quick lookup (Australian Owned uses same icon as Kiwi Owned)
  const iconMap = new Map<string, string>();
  defaultBenefits.forEach((benefit) => {
    if (benefit.title) {
      const key = benefit.title.toLowerCase().trim();
      iconMap.set(key, benefit.icon || "inline");
      if (key === "australian owned") iconMap.set("kiwi owned", benefit.icon || "inline");
    }
  });

  // Icons from strength-section-icon (used when icon is "default" – avoids generic profile icon)
  const WHO_FOR_ICONS = [
    "user",
    "paint-house",
    "document-dollor",
    "magnify-money",
    "man-bulb",
    "bulb-gear",
  ];
  const customIconsList = [
    "bulb-gear",
    "custom-knob",
    "document-dollor",
    "download",
    "magnify-money",
    "man-bulb",
    "node-chain",
    "not-equal",
    "paint-house",
    "stopwatch",
    "user",
  ];

  // If cards are provided from Sanity, map them to use icons based on selection
  const benefits: StrengthsCard[] =
    cards && cards.length > 0
      ? cards.map((card, index) => {
          let iconValue: string;

          // If icon is explicitly set and not "default", use it
          if (card.icon && card.icon !== "default") {
            if (customIconsList.includes(card.icon)) {
              iconValue = `/strength-section-icon/icons/${card.icon}.svg`;
            } else {
              iconValue = card.icon;
            }
          } else {
            // Use strength-section icon by index (no generic profile icon)
            const iconName =
              WHO_FOR_ICONS[index % WHO_FOR_ICONS.length];
            iconValue = `/strength-section-icon/icons/${iconName}.svg`;
          }

          return {
            icon: iconValue,
            title: card.title,
            description: card.description,
          };
        })
      : defaultBenefits;

  const sanitizedSmallHeading = sanitizeText(smallHeading);
  const sanitizedMainHeading = sanitizeText(mainHeading);

  return (
    <section className="py-16 px-4 bg-[#f6f1ea]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold text-center">
          {sanitizedSmallHeading || "Our Strengths & Commitments"}
        </h2>
        <div className="w-16 mx-auto h-1 bg-[#ffcb05] mt-2"></div>
        <h2 className="text-5xl md:text-6xl text-zinc-700 text-center mb-6 urw-bold mt-12">
          {sanitizedMainHeading || "What Sets Us Apart"}
        </h2>
        {bodyText ? (
          <p className="text-lg text-zinc-600 text-center max-w-2xl mx-auto mb-12 sentient-light">
            {sanitizeText(bodyText)}
          </p>
        ) : (
          <div className="mb-12" />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  {!benefit.icon ||
                  benefit.icon === "inline" ||
                  benefit.icon === "default" ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-12 h-12 text-zinc-700"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      />
                    </svg>
                  ) : (
                    <Image
                      src={benefit.icon}
                      alt={`${benefit.title || "Benefit"} icon`}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-zinc-800 mb-3 urw-bold">
                {sanitizeText(benefit.title)}
              </h3>

              <p className="text-lg text-zinc-700 leading-relaxed sentient-light">
                {sanitizeText(benefit.description)}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-12">
          <Link
            href={ctaUrl ?? "/contact-us"}
            className="bg-[#ffcb05] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase flex items-center gap-2"
          >
            {ctaLabel}
            <GoArrowRight className="text-2xl mb-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BenefitsNewDevelopments;
