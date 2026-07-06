// ─────────────────────────────────────────────────────────────────────────────
// SITE SETTINGS — everything you need to rebrand this catalog lives here.
// No coding required: edit the values, run `npm run build`, redeploy.
// ─────────────────────────────────────────────────────────────────────────────

// Your company / distributor name. Used in the header, entry page, and footer.
export const COMPANY_NAME = 'Easy Cannabis Co.'

// Optional logo image for the header + entry page.
// Drop a PNG into /public (e.g. /public/my-logo.png), then set:
//   export const LOGO_IMAGE = '/my-logo.png'
// Leave as null to show COMPANY_NAME as a text wordmark instead.
export const LOGO_IMAGE = null

// The access code buyers type on the entry page.
// NOTE: this is a light client-side gate for a private catalog — it is NOT
// strong security. Anyone technical could read it. Do not put truly sensitive
// data behind it.
export const ACCESS_PASSWORD = 'demo'

// Where the "Contact Sales" buttons send buyers.
export const SALES_EMAIL = 'sales@example.com'
export const SALES_PHONE = '(000) 000-0000'

// Show wholesale unit prices on product cards and detail popups?
// Set to false to hide all pricing.
export const SHOW_PRICES = true

// Footer / compliance text shown on every page.
export const FOOTER_TEXT =
  'Private buyer catalog for licensed retail partners only. Product availability subject to change. Orders must be placed directly through your sales representative.'
