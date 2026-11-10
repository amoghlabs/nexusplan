/**
 * Exact formatting per docs/CONTENT.md:
 * - INR with en-IN (₹45,000)
 * - Compact INR (₹84k, ₹31.5k)
 * - Time in HH:mm:ss Asia/Kolkata
 * - Percentages with a true Unicode minus sign (−36%)
 */

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactINR(amount: number): string {
  if (amount >= 1000) {
    const k = amount / 1000;
    const formatted = Number.isInteger(k) ? k.toString() : k.toFixed(1);
    return `₹${formatted}k`;
  }
  return `₹${amount}`;
}

export function formatPercentChange(changePct: number): string {
  const rounded = Math.round(changePct);
  if (rounded < 0) {
    return `−${Math.abs(rounded)}%`;
  }
  return `+${rounded}%`;
}

export function formatISTTime(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

