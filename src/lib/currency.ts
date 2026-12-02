/**
 * Formats an amount in Bangladeshi Taka (BDT) using South Asian digit grouping.
 * Example: 12500 -> "৳ 12,500"
 */
export function formatBdt(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(rounded);
  return `৳ ${formatted}`;
}

export function calculateDiscountPercent(priceBdt: number, compareAtPriceBdt?: number): number {
  if (!compareAtPriceBdt || compareAtPriceBdt <= priceBdt) {
    return 0;
  }
  return Math.round(((compareAtPriceBdt - priceBdt) / compareAtPriceBdt) * 100);
}
