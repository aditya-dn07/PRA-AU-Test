export function normalizeTelHref(value?: string): string {
  const number = value?.trim().replace(/^tel:/i, "").replace(/[^\d+]/g, "");
  return number && /^\+?\d+$/.test(number) ? `tel:${number}` : "";
}
