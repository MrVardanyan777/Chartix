import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Formats a numeric value as a currency string using Intl.NumberFormat.
// Safe against null/undefined/NaN values.
export function formatCurrency(
  value: number | null | undefined,
  options?: {
    locale?: string
    currency?: string
    minimumFractionDigits?: number
    maximumFractionDigits?: number
  }
): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "N/A"

  const {
    locale = "en-US",
    currency = "USD",
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
  } = options || {}

  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits,
      maximumFractionDigits,
    }).format(value)
  } catch {
    // Fallback formatting if Intl throws for any reason
    const fixed = value.toFixed(Math.min(Math.max(minimumFractionDigits, 0), 20))
    return `${currency} ${fixed}`
  }
}
