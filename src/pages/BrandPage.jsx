import { useMemo, useState } from 'react'
import SmartImage from '../components/SmartImage'
import ProductCard from '../components/ProductCard'
import { getBrand, getProductsForBrand } from '../lib/data'
import { SALES_EMAIL, COMPANY_NAME } from '../config'

export default function BrandPage({ brandId, onBack, onOpenProduct }) {
  const brand = getBrand(brandId)
  const products = useMemo(() => getProductsForBrand(brandId), [brandId])
  const [category, setCategory] = useState('All')

  if (!brand) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <p className="text-sage/70">Brand not found.</p>
        <button onClick={onBack} className="mt-4 text-gold hover:underline">
          ← Back to catalog
        </button>
      </div>
    )
  }

  const categories = Array.from(new Set(products.map((p) => p.category)))
  const visible = category === 'All' ? products : products.filter((p) => p.category === category)

  const mailto = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(
    `Wholesale inquiry — ${brand.name}`,
  )}`

  return (
    <div>
      {/* Hero */}
      <div className="relative h-56 overflow-hidden border-b border-line sm:h-72">
        <SmartImage
          src={brand.hero}
          alt={`${brand.name} hero`}
          label={brand.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto flex max-w-7xl items-end gap-4 px-5 pb-6 sm:px-8">
            <div
              className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-line shadow-card ${
                brand.logoBg === 'dark' ? 'bg-ink' : 'bg-white'
              }`}
            >
              <SmartImage
                src={brand.logo}
                alt={`${brand.name} logo`}
                label={brand.name}
                className="h-full w-full object-contain p-1.5"
              />
            </div>
            <div className="pb-1">
              <h1 className="font-display text-3xl font-semibold text-cream">{brand.name}</h1>
              <p className="text-sage/80">{brand.tagline}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-sage/70 transition hover:text-gold"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 3L5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All brands
        </button>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* About / actions */}
          <aside className="lg:col-span-1">
            <div className="rounded-xl border border-line bg-panel p-6">
              <h2 className="font-display text-lg font-semibold text-cream">About {brand.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-sage/80">{brand.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(brand.categories || []).map((c) => (
                  <span
                    key={c}
                    className="rounded-md border border-line bg-panel2 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-sage/70"
                  >
                    {c}
                  </span>
                ))}
              </div>

              {brand.sellSheets?.length > 0 && (
                <div className="mt-6">
                  <p className="text-[11px] uppercase tracking-wide text-sage/50">Media / Sell Sheets</p>
                  <div className="mt-2 space-y-2">
                    {brand.sellSheets.map((s) => (
                      <a
                        key={s.url}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-lg border border-line bg-panel2 px-3 py-2 text-sm text-sage transition hover:border-gold/40 hover:text-gold"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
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
                Contact Sales
              </a>
            </div>
          </aside>

          {/* Product menu */}
          <div className="lg:col-span-2">
            <div className="flex items-end justify-between border-b border-line pb-3">
              <h2 className="font-display text-xl font-semibold text-cream">Product Menu</h2>
              <span className="text-xs uppercase tracking-wide text-sage/50">
                {products.length} SKU(s)
              </span>
            </div>

            {brand.menuStatus === 'coming-soon' && (
              <div className="mt-4 rounded-lg border border-sky-500/30 bg-sky-500/10 p-4 text-sm text-sky-200">
                Full menu coming soon. The items below are placeholders — contact
                your {' '}
                <a href={mailto} className="font-semibold underline">
                  {COMPANY_NAME} sales rep
                </a>{' '}
                for the current {brand.name} line sheet.
              </div>
            )}

            {categories.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {['All', ...categories].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      category === c
                        ? 'border-gold bg-gold text-ink'
                        : 'border-line bg-panel text-sage/80 hover:border-gold/40 hover:text-cream'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            {visible.length === 0 ? (
              <p className="mt-6 rounded-xl border border-line bg-panel p-8 text-center text-sage/60">
                No products listed yet. Check back soon or contact sales.
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} onOpen={onOpenProduct} showBrand={false} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
