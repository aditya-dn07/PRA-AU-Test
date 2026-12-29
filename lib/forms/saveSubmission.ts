import "server-only";
import { getWriteClient } from "../../sanity/lib/writeClient";
import { FORMS, type FormId } from "./config";
import { getSubmittedDate } from "./date";

const FORM_LABELS: Record<string, FormId> = {
  "contact-us": "contact-us",
  contact: "get-in-touch",
  "get-in-touch": "get-in-touch",
  "investment-enquiry": "investment-enquiry",
  "become-contractor": "become-contractor",
  "sell-your-land": "sell-your-land",
  newsletter: "newsletter",
  "download-brochure": "download-brochure",
  "book-visit": "book-visit",
};

// Only audited form fields can be stored: unknown fields, including honeypots,
// credentials and client-supplied document metadata, are never copied.
const EXTRA_LABELS = [
  ["firstName", "First name"],
  ["lastName", "Last name"],
  ["residenceType", "Residence type"],
  ["buyerType", "Buyer type"],
  ["companyName", "Company name"],
  ["trade", "Trade"],
  ["city", "City"],
  ["teamSize", "Team size and availability"],
  ["yearsTrading", "Years trading"],
  ["healthSafetyPolicy", "Health and safety policy"],
  ["additionalNotes", "Additional notes"],
  ["propertyTitle", "Property"],
  ["unitName", "Unit"],
  ["purpose", "Enquiry purpose"],
  ["date", "Preferred date"],
  ["time", "Preferred time"],
  ["preference1", "Preference 1"],
  ["preference2", "Preference 2"],
] as const;

function text(value: unknown, limit: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, limit);
}

function sourcePage(value: unknown): string {
  const raw = text(value, 2048);
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    // Queries, fragments and URL credentials can contain sensitive data.
    return `${url.origin}${url.pathname}`.slice(0, 2048);
  } catch {
    return "";
  }
}

export async function saveSubmission(data: Record<string, unknown>): Promise<void> {
  try {
    if (!process.env.SANITY_WRITE_TOKEN && !process.env.SANITY_API_TOKEN) return;

    const incomingLabel = text(data.formType, 100);
    const formSource = text(data.formSource, 100);
    const label = incomingLabel === "contact" &&
      (formSource === "get-in-touch" || formSource === "investment-enquiry")
      ? formSource
      : incomingLabel;
    const formType = Object.hasOwn(FORM_LABELS, label)
      ? FORM_LABELS[label]
      : FORMS[0].id;
    const fullName = [text(data.firstName, 200), text(data.lastName, 200)]
      .filter(Boolean).join(" ");
    const extraFields = EXTRA_LABELS.flatMap(([key, label]) => {
      const value = text(data[key], 4000);
      return value ? [{ _type: "object", _key: key, label: text(label, 100), value }] : [];
    }).slice(0, 50);
    const submittedAt = new Date();

    await getWriteClient().create({
      _type: "formSubmission",
      formType,
      name: text(text(data.name, 200) || fullName, 200),
      email: text(data.email, 320),
      phone: text(data.phone, 100),
      message: text(data.message, 10000),
      sourcePage: sourcePage(data.sourcePage),
      extraFields,
      status: "new",
      submittedAt: submittedAt.toISOString(),
      submittedDate: getSubmittedDate(submittedAt),
    });
  } catch {
    // Never expose the SDK error, request body, personal data or credentials.
    console.error("[forms] save failed");
  }
}
