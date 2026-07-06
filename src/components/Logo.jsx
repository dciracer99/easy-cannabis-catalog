import { COMPANY_NAME, LOGO_IMAGE } from '../config'

// Site wordmark. Set LOGO_IMAGE in src/config.js to use your own logo file;
// leave it null to render the company name as a styled text wordmark.
export default function Logo({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3"
      aria-label={`${COMPANY_NAME} home`}
    >
      {LOGO_IMAGE ? (
        <img src={LOGO_IMAGE} alt={COMPANY_NAME} className="h-9 w-auto sm:h-10" />
      ) : (
        <span className="leading-tight text-left">
          <span className="block font-display text-lg font-semibold tracking-tight text-cream">
            {COMPANY_NAME}
          </span>
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-sage/70">
            Wholesale Buyer Catalog
          </span>
        </span>
      )}
    </button>
  )
}
