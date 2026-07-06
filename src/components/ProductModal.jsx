import { useEffect } from 'react'
import SmartImage from './SmartImage'
import Tag from './Tag'
import { getBrand, getBrandName } from '../lib/data'
import { SALES_EMAIL, SHOW_PRICES } from '../config'

export default function ProductModal({ product, onClose }) {
  // Close on Escape, lock body scroll while open.
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!product) return null

  const brand = getBrand(product.brandId)
  const mailto = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(
    `Wholesale inquiry — ${getBrandName(product.brandId)} — ${product.name}`,
  )}`

  const strains = product.strains || []

  const specs = [
    ['Brand', getBrandName(product.brandId)],
    ['Category', product.category],
    ['Subcategory', product.subcategory],
    ['Product type', product.productType],
    ['Size / Weight', product.size],
    ['Case size', product.caseSize],
    ['THC', product.thc],
    ['CBD', product.cbd],
    SHOW_PRICES ? ['Wholesale / unit', product.wholesalePrice] : null,
    ['Availability', product.availability],
  ].filter((row) => row && row[1])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-line bg-panel shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-sage transition hover:bg-ink hover:text-cream"
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square bg-panel2 md:aspect-auto">
            <SmartImage
              src={product.image}
              alt={product.name}
              label={product.name}
              className="h-full w-full object-cover"
            />
            {(product.tags || []).length > 0 && (
              <div className="absolute left-3 top-3 flex flex-wrap gap-1">
                {product.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col p-6">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-gold/80">
              {getBrandName(product.brandId)}
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-cream">
              {product.name}
            </h2>

            {product.description && (
              <p className="mt-3 text-sm leading-relaxed text-sage/80">
                {product.description}
              </p>
            )}

            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {specs.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11px] uppercase tracking-wide text-sage/50">{label}</dt>
                  <dd className="text-cream/90">{value}</dd>
                </div>
              ))}
            </dl>

            {strains.length > 0 && (
              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-wide text-sage/50">
                  {strains.length > 1
                    ? `Available strains / flavors (${strains.length})`
                    : 'Strain / flavor'}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {strains.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-line bg-panel2 px-2 py-0.5 text-xs text-cream/85"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.complianceNotes && (
              <div className="mt-5 rounded-lg border border-line bg-panel2 p-3">
                <p className="text-[11px] uppercase tracking-wide text-sage/50">Compliance</p>
                <p className="mt-1 text-xs text-sage/80">{product.complianceNotes}</p>
              </div>
            )}

            {brand?.sellSheets?.length > 0 && (
              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-wide text-sage/50">Media / Sell Sheets</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {brand.sellSheets.map((s) => (
                    <a
                      key={s.url}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel2 px-3 py-1.5 text-xs font-medium text-sage transition hover:border-gold/40 hover:text-gold"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 3v5h5M14 3l5 5v11a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1h8z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            )}

            <a
              href={mailto}
              className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-gold px-4 py-3 text-sm font-semibold text-ink transition hover:bg-goldsoft"
            >
              Contact Sales About This Product
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
