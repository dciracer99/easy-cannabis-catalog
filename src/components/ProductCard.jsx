import SmartImage from './SmartImage'
import Tag from './Tag'
import { getBrandName } from '../lib/data'
import { SHOW_PRICES } from '../config'

const AVAILABILITY_STYLES = {
  'In Stock': 'text-emerald-300',
  Limited: 'text-amber-300',
  Promo: 'text-rose-300',
  New: 'text-sage',
  'Coming Soon': 'text-sky-300',
  'Out of Stock': 'text-sage/40',
}

export default function ProductCard({ product, onOpen, showBrand = true }) {
  const strains = product.strains || []
  const previewStrains = strains.slice(0, 3).join(', ')
  const extra = strains.length - 3

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-line bg-panel shadow-card transition hover:border-gold/40">
      <div className="relative aspect-square overflow-hidden bg-panel2">
        <SmartImage
          src={product.image}
          alt={product.name}
          label={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {(product.tags || []).length > 0 && (
          <div className="absolute left-2 top-2 flex flex-wrap gap-1">
            {product.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {showBrand && (
          <span className="text-[11px] font-semibold uppercase tracking-wide text-gold/80">
            {getBrandName(product.brandId)}
          </span>
        )}
        <h3 className="mt-0.5 font-display text-base font-semibold leading-snug text-cream">
          {product.name}
        </h3>

        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-sage/70">
          <span>{product.category}</span>
          {product.size && (
            <>
              <span className="text-sage/30">&middot;</span>
              <span>{product.size}</span>
            </>
          )}
          {product.caseSize && (
            <>
              <span className="text-sage/30">&middot;</span>
              <span>{product.caseSize}</span>
            </>
          )}
        </div>

        {strains.length > 0 && (
          <div className="mt-3 rounded-lg border border-line bg-panel2 px-3 py-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-sage/50">
              {strains.length > 1 ? `${strains.length} strains / flavors` : 'Strain / flavor'}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs text-cream/85">
              {previewStrains}
              {extra > 0 && <span className="text-sage/60"> +{extra} more</span>}
            </p>
          </div>
        )}

        <div className="mt-3 flex items-center justify-between text-xs">
          <span className={`font-medium ${AVAILABILITY_STYLES[product.availability] || 'text-sage'}`}>
            {product.availability}
          </span>
          {SHOW_PRICES && product.wholesalePrice && (
            <span className="font-semibold text-goldsoft">
              {product.wholesalePrice}
              <span className="font-normal text-sage/50"> /unit</span>
            </span>
          )}
        </div>

        <button
          onClick={() => onOpen(product)}
          className="mt-4 w-full rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-sm font-semibold text-goldsoft transition hover:bg-gold hover:text-ink"
        >
          View details
        </button>
      </div>
    </div>
  )
}
