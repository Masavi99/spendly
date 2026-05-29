/**
 * Generate a random short ID string.
 */
export function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * Format a number as a USD dollar string.
 * e.g. 1234.5 → "$1,234.50"
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

/**
 * Format a date string to a short readable label.
 * e.g. "2026-05-23" → "May 23"
 */
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
