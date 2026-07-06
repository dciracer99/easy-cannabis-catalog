import { FOOTER_TEXT, COMPANY_NAME, SALES_EMAIL } from '../config'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-panel/60">
      <div className="mx-auto max-w-7xl px-5 py-10 text-center sm:px-8">
        <p className="mx-auto max-w-3xl text-xs leading-relaxed text-sage/70">
          {FOOTER_TEXT}
        </p>
        <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-sage/40">
          {COMPANY_NAME} &middot;{' '}
          <a href={`mailto:${SALES_EMAIL}`} className="hover:text-gold">
            {SALES_EMAIL}
          </a>
        </p>
      </div>
    </footer>
  )
}
