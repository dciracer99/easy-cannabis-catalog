import { useMemo, useState } from 'react'
import { brands, products, allCategories, featuredProducts } from '../lib/data'
import BrandCard from '../components/BrandCard'
import ProductCard from '../components/ProductCard'
import { COMPANY_NAME } from '../config'

export default function Home({ onOpenBrand, onOpenProduct }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const q = query.trim().toLowerCase()

  // Filter brands by search text + category chip.
  const filteredBrands = useMemo(() => {
    const matches = brands.filter((b) => {
      const inCategory = category === 'All' || (b.categories || []).includes(category)
      if (!inCategory) return false
      if (!q) return true
      const haystack = [b.name, b.tagline, b.description, ...(b.categories || [])]
        .join(' ')
        .toLowerCase()
      // Also match if any product under the brand matches the query.
      const productMatch = products.some(
        (p) =>
          p.brandId === b.id &&
          [p.name, p.category, p.productType, ...(p.strains || [])]
            .join(' ')
            .toLowerCase()
            .includes(q),
      )
      return haystack.includes(q) || productMatch
    })
    // Brands with a full menu first; "coming soon" placeholders sink to the end.
    return matches.sort(
      (a, b) =>
        (a.menuStatus === 'coming-soon' ? 1 : 0) - (b.menuStatus === 'coming-soon' ? 1 : 0),
    )
  }, [q, category])

  // When searching, also surface matching individual products.
  const matchingProducts = useMemo(() => {
    if (!q) return []
    return products.filter((p) => {
      const inCategory = category === 'All' || p.category === category
      if (!inCategory) return false
      return [p.name, p.category, p.productType, p.subcategory, ...(p.strains || [])]
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
  }, [q, category])

  return (
    <div className="mx-auto max-w-7xl px-5 pb-8 pt-8 sm:px-8">
      {/* Hero */}
      <section className="rounded-2xl border border-line bg-gradient-to-br from-panel to-panel2 p-8 sm:p-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold/80">
          Private Wholesale Portal
        </p>
        <h1 className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl">
          The {COMPANY_NAME} brand &amp; product catalog for licensed retail partners.
        </h1>
        <p className="mt-3 max-w-2xl text-sage/70">
          Browse our full lineup of premium cannabis brands, view product menus, case
          sizes, and sell sheets. To place an order, contact your {COMPANY_NAME} sales
          representative.
        </p>

        {/* Search */}
        <div className="mt-6 max-w-xl">
          <div className="flex items-center gap-2 rounded-xl border border-line bg-ink px-4 py-3 focus-within:border-gold/50">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-sage/50" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4-4" strokeLinecap="round" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brands, strains, products…"
              className="w-full bg-transparent text-cream placeholder-sage/40 outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-sage/50 hover:text-cream" aria-label="Clear search">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Category filters */}
      <div className="mt-8 flex flex-wrap gap-2">
        {['All', ...allCategories].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              category === c
                ? 'border-gold bg-gold text-ink'
                : 'border-line bg-panel text-sage/80 hover:border-gold/40 hover:text-cream'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Featured / New — only when not actively searching */}
      {!q && category === 'All' && featuredProducts.length > 0 && (
        <section className="mt-12">
          <SectionHeading title="Featured & New" subtitle="Highlights from across the catalog" />
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featuredProducts.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} onOpen={onOpenProduct} />
            ))}
          </div>
        </section>
      )}

      {/* Matching products (search mode) */}
      {q && matchingProducts.length > 0 && (
        <section className="mt-12">
          <SectionHeading title="Matching products" subtitle={`${matchingProducts.length} result(s)`} />
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {matchingProducts.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={onOpenProduct} />
            ))}
          </div>
        </section>
      )}

      {/* Brand grid */}
      <section className="mt-12">
        <SectionHeading
          title={q || category !== 'All' ? 'Matching brands' : 'All brands'}
          subtitle={`${filteredBrands.length} brand(s)`}
        />
        {filteredBrands.length === 0 ? (
          <p className="mt-6 rounded-xl border border-line bg-panel p-8 text-center text-sage/60">
            No brands match your search. Try a different term or category.
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredBrands.map((b) => (
              <BrandCard key={b.id} brand={b} onOpen={onOpenBrand} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function SectionHeading({ title, subtitle }) {
  return (
    <div className="flex items-end justify-between border-b border-line pb-3">
      <h2 className="font-display text-xl font-semibold text-cream">{title}</h2>
      {subtitle && <span className="text-xs uppercase tracking-wide text-sage/50">{subtitle}</span>}
    </div>
  )
}
