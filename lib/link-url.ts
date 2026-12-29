export function normalizeTelHref(value?: string): string {
  const number = value?.trim().replace(/^tel:/i, "").replace(/^\+61\s*\(0\)/, "+61").replace(/[^\d+]/g, "");
  return number && /^\+?\d+$/.test(number) ? `tel:${number}` : "";
}

export function isPlaceholderAustralianPhone(value?: string) {
  return ["tel:+61812345678", "tel:0812345678", "tel:+61123456789", "tel:0123456789"].includes(normalizeTelHref(value));
}

export function australianTelHref(value?: string) {
  const href = normalizeTelHref(value);
  if (isPlaceholderAustralianPhone(value)) return "";
  if (/^tel:\+61[23478]\d{8}$/.test(href)) return href;
  if (/^tel:0[23478]\d{8}$/.test(href)) return href.replace("tel:0", "tel:+61");
  if (/^tel:(?:13\d{4}|1[38]00\d{6})$/.test(href)) return href;
  return "";
}


// Published in the Australian Contact Us general enquiries and team records.
export const AU_GENERAL_ENQUIRY_PHONE = "+61 452 212 121";
export const AU_GENERAL_ENQUIRY_EMAIL = "paiman@pradevelopments.com.au";
export const AU_PUBLIC_ENQUIRY_CONTACTS = [
  { phoneNumber: AU_GENERAL_ENQUIRY_PHONE, email: AU_GENERAL_ENQUIRY_EMAIL },
  { phoneNumber: "+61 412 040 520", email: "zia@pradevelopments.com.au" },
];

export function getAustralianPolicyContact(line: string) {
  const match = /^\s*(phone|telephone|e-?mail)\s*:\s*([\s\S]*)$/i.exec(line);
  if (!match) return null;

  if (/^(phone|telephone)$/i.test(match[1])) {
    const links = new Map<string, string>();
    for (const entry of match[2].split(/\s+(?:or|and)\s+|[,;/\n]/i)) {
      const value = publishedAustralianPhone(entry);
      const href = australianTelHref(value);
      if (value && href) links.set(href, value);
    }
    if (links.size === 0) {
      links.set(australianTelHref(AU_GENERAL_ENQUIRY_PHONE), AU_GENERAL_ENQUIRY_PHONE);
    }
    return { label: "Phone", links: Array.from(links, ([href, value]) => ({ href, value })) };
  }

  const publishedEmails = [...new Set(
    match[2].match(/[A-Z0-9._%+-]+@pradevelopments\.com\.au\b/gi)?.map((email) => email.toLowerCase()) ?? []
  )];
  const emails = publishedEmails.length > 1 ? publishedEmails : [AU_GENERAL_ENQUIRY_EMAIL];
  return { label: "Email", links: emails.map((value) => ({ href: `mailto:${value}`, value })) };
}

export function publishedAustralianPhone(value?: string) {
  const href = australianTelHref(value);
  if (!href) return undefined;
  return href === "tel:+61424715722" ? AU_GENERAL_ENQUIRY_PHONE : value?.trim();
}
