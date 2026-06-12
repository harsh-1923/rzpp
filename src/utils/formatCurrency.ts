const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
})

/**
 * Formats an amount (in rupees) as Indian-locale currency, e.g. `₹1,29,900.00`.
 * Non-finite input falls back to ₹0 so the UI never renders `NaN`.
 */
export function formatCurrency(amount: number): string {
  return inrFormatter.format(Number.isFinite(amount) ? amount : 0)
}
