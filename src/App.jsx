import { useState, useEffect } from 'react'
import PasswordGate, { hasAccess, clearAccess } from './components/PasswordGate'
import Logo from './components/Logo'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import Home from './pages/Home'
import BrandPage from './pages/BrandPage'

export default function App() {
  const [unlocked, setUnlocked] = useState(hasAccess())
  // view is either { name: 'home' } or { name: 'brand', id }
  const [view, setView] = useState({ name: 'home' })
  const [activeProduct, setActiveProduct] = useState(null)

  // Scroll to top whenever the page changes.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [view])

  if (!unlocked) {
    return <PasswordGate onUnlock={() => setUnlocked(true)} />
  }

  const goHome = () => setView({ name: 'home' })
  const openBrand = (id) => setView({ name: 'brand', id })

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
          <Logo onClick={goHome} />
          <button
            onClick={() => {
              clearAccess()
              setUnlocked(false)
              goHome()
            }}
            className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-sage/70 transition hover:border-gold/40 hover:text-gold"
          >
            Lock catalog
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">
        {view.name === 'home' ? (
          <Home onOpenBrand={openBrand} onOpenProduct={setActiveProduct} />
        ) : (
          <BrandPage
            brandId={view.id}
            onBack={goHome}
            onOpenProduct={setActiveProduct}
          />
        )}
      </main>

      <Footer />

      {/* Product detail modal */}
      {activeProduct && (
        <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
      )}
    </div>
  )
}
