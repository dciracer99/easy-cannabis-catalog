import SmartImage from './SmartImage'
import { productCount } from '../lib/data'

export default function BrandCard({ brand, onOpen }) {
  return (
    <button
      onClick={() => onOpen(brand.id)}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-panel text-left shadow-card transition hover:border-gold/40 hover:shadow-lg"
    >
      <div className="relative h-32 overflow-hidden bg-panel2">
        <SmartImage
          src={brand.hero}
          alt={`${brand.name} hero`}
          label={brand.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <div
            className={`h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-line ${
              brand.logoBg === 'dark' ? 'bg-ink' : 'bg-white'
            }`}
          >
            <SmartImage
              src={brand.logo}
              alt={`${brand.name} logo`}
              label={brand.name}
              className="h-full w-full object-contain p-1"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-cream">{brand.name}</h3>
          {brand.menuStatus === 'coming-soon' ? (
            <span className="shrink-0 rounded-full border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
              Menu soon
            </span>
          ) : (
            <span className="shrink-0 rounded-full bg-panel2 px-2 py-0.5 text-[10px] font-semibold text-sage/70">
              {productCount(brand.id)} SKUs
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-sage/70">{brand.tagline}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(brand.categories || []).map((c) => (
            <span
              key={c}
              className="rounded-md border border-line bg-panel2 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-sage/70"
            >
              {c}
            </span>
          ))}
        </div>

        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold transition group-hover:gap-2">
          View brand
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </button>
  )
}
