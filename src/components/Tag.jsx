// Small colored pill for product tags (New, Bestseller, Promo, Limited).
const STYLES = {
  New: 'bg-moss/20 text-sage border-moss/40',
  Bestseller: 'bg-gold/20 text-goldsoft border-gold/40',
  Promo: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  Limited: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Sample: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
}

export default function Tag({ children }) {
  const style = STYLES[children] || 'bg-panel2 text-sage border-line'
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${style}`}
    >
      {children}
    </span>
  )
}
