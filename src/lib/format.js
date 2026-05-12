import { categories } from '../data/products.js'

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value || 0)

export const formatNumber = (value) =>
  new Intl.NumberFormat('en-US').format(value || 0)

export function formatCategoryLabel(slug) {
  const match = categories.find((c) => c.slug === slug)
  return match?.label ?? slug
}
