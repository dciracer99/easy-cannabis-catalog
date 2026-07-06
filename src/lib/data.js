import brands from '../data/brands.json'
import products from '../data/products.json'

export { brands, products }

// Map for quick brand lookups by id.
export const brandsById = Object.fromEntries(brands.map((b) => [b.id, b]))

export function getBrand(id) {
  return brandsById[id]
}

export function getProductsForBrand(brandId) {
  return products.filter((p) => p.brandId === brandId)
}

export function getBrandName(brandId) {
  return brandsById[brandId]?.name ?? brandId
}

// Every category that appears on any brand, sorted, for the filter chips.
export const allCategories = Array.from(
  new Set(brands.flatMap((b) => b.categories || [])),
).sort()

// Products flagged "New" or recently added — shown in the Featured section.
export const featuredProducts = products.filter((p) =>
  (p.tags || []).some((t) => ['New', 'Bestseller'].includes(t)),
)

// Count of products per brand, for the brand cards.
export function productCount(brandId) {
  return products.filter((p) => p.brandId === brandId).length
}
