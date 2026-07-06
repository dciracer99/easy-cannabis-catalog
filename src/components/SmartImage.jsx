import { useState } from 'react'

// Renders an image, but if the file is missing (which it will be until you drop
// real photos into /public/images), it gracefully falls back to a clean
// lettered placeholder instead of a broken-image icon.
export default function SmartImage({ src, alt, label, className = '', rounded = '' }) {
  const [failed, setFailed] = useState(false)

  const initials = (label || alt || '?')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-panel2 border border-line text-sage/50 ${rounded} ${className}`}
        aria-label={alt}
      >
        <span className="font-display text-2xl tracking-wide">{initials}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${rounded} ${className}`}
    />
  )
}
