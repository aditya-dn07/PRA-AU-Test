export const FORMS = [
  { id: "contact-us", title: "Contact Us" },
  { id: "get-in-touch", title: "Get in Touch" },
  { id: "investment-enquiry", title: "Investment Enquiry" },
  { id: "become-contractor", title: "Become a Contractor" },
  { id: "sell-your-land", title: "Sell Your Land" },
  { id: "newsletter", title: "Newsletter" },
  { id: "download-brochure", title: "Download Brochure" },
  { id: "book-visit", title: "Book a Visit" },
] as const;

export type FormId = (typeof FORMS)[number]["id"];
