// Used by both HTML inputs and the submission endpoint.
export const enquiryPhonePattern = String.raw`\+?(?:[\s\(\).\-]*[0-9]){7,15}[\s\(\).\-]*`;

const enquiryPhoneRegex = new RegExp(`^(?:${enquiryPhonePattern})$`);

export function isValidEnquiryPhone(value: unknown): value is string {
  return typeof value === "string" && enquiryPhoneRegex.test(value.trim());
}
