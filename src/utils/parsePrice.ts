// Whole-string format: digits, then an optional dot followed by one or two digits.
const PRICE_PATTERN = /^\d+(\.\d{1,2})?$/;
export function parsePrice(text: string): number | null {
  // TODO M08.4.5: trim and validate the whole decimal string, convert safely, require finite EUR 0.01–10000.
  // Accept a dot and at most two fractional digits. Reject commas, exponents and partial numeric strings.
  const trimmed = text.trim();
  if (trimmed === '' || !PRICE_PATTERN.test(trimmed)) return null;
  const price = Number(trimmed);
  if (!Number.isFinite(price) || price < 0.01 || price > 10000) return null;
  return price;
}
