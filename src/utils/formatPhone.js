/**
 * formatPhone – formats a raw phone number string for display.
 *
 * Example:
 *   formatPhone('3051234567') → '(305) 123-4567'
 *
 * TODO: Adjust formatting to match your preferred phone number style.
 */
export function formatPhone(raw = '') {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
  }
  return raw // Return as-is if not a 10-digit number
}
