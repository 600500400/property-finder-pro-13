// Gross rental yield, as the RealityScanner scanner and its Metodika page define it:
// monthly rent × 12 ÷ purchase price. Before owner costs, vacancy, financing and income tax.

const NBSP = "\u00a0";
const whole = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 0 });
const oneDecimal = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Yield as a fraction (0.04 = 4 %), or null when either figure is missing or not positive. */
export function grossYield(monthlyRent: number | null, price: number | null): number | null {
  if (monthlyRent == null || price == null) return null;
  if (!Number.isFinite(monthlyRent) || !Number.isFinite(price)) return null;
  if (monthlyRent <= 0 || price <= 0) return null;
  return (monthlyRent * 12) / price;
}

export function formatKc(amount: number): string {
  return `${whole.format(Math.round(amount))}${NBSP}Kč`;
}

export function formatNumber(amount: number): string {
  return whole.format(Math.round(amount));
}

export function formatPercent(fraction: number): string {
  return `${oneDecimal.format(fraction * 100)}${NBSP}%`;
}

/** The calculation in words with the actual numbers; null when the yield cannot be computed. */
export function yieldInWords(monthlyRent: number | null, price: number | null): string | null {
  const result = grossYield(monthlyRent, price);
  if (result == null || monthlyRent == null || price == null) return null;
  return `${formatKc(monthlyRent)} × 12 = ${formatKc(monthlyRent * 12)} ročně ÷ ${formatKc(price)} = ${formatPercent(result)}`;
}

/** Reads an amount the way people type it: spaces, a trailing "Kč", a pasted "4 500 000". */
export function parseAmount(text: string): number | null {
  const digits = text.replace(/[^\d]/g, "");
  if (!digits) return null;
  const value = Number(digits);
  return Number.isFinite(value) ? value : null;
}

/** Below this many comparable listings the estimate is labelled "málo dat". */
export const SMALL_SAMPLE = 5;
