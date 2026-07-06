import { useState } from 'react'
import { ACCESS_PASSWORD, COMPANY_NAME, FOOTER_TEXT } from '../config'
import Logo from './Logo'

const STORAGE_KEY = 'catalog-access'

export function hasAccess() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'granted'
  } catch {
    return false
  }
}

export function clearAccess() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

export default function PasswordGate({ onUnlock }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  function submit(e) {
    e.preventDefault()
    if (value.trim() === ACCESS_PASSWORD) {
      try {
        localStorage.setItem(STORAGE_KEY, 'granted')
      } catch {
        /* ignore — still unlock for this session */
      }
      onUnlock()
    } else {
      setError(true)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo onClick={() => {}} />
        </div>

        <div className="rounded-2xl border border-line bg-panel/80 p-8 shadow-card backdrop-blur">
          <h1 className="text-center font-display text-2xl font-semibold text-cream">
            Private Buyer Catalog
          </h1>
          <p className="mt-2 text-center text-sm text-sage/70">
            For licensed retail partners of {COMPANY_NAME}. Please enter the
            access code provided by your sales representative.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-3">
            <input
              type="password"
              autoFocus
              value={value}
              onChange={(e) => {
                setValue(e.target.value)
                setError(false)
              }}
              placeholder="Access code"
              className="w-full rounded-lg border border-line bg-ink px-4 py-3 text-cream placeholder-sage/40 outline-none transition focus:border-gold/60 focus:ring-1 focus:ring-gold/40"
            />
            {error && (
              <p className="text-sm text-rose-400">
                Incorrect access code. Please try again.
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-lg bg-gold px-4 py-3 font-semibold text-ink transition hover:bg-goldsoft"
            >
              Enter Catalog
            </button>
          </form>
        </div>

        <p className="mx-auto mt-8 max-w-sm text-center text-[11px] leading-relaxed text-sage/50">
          {FOOTER_TEXT}
        </p>
      </div>
    </div>
  )
}
