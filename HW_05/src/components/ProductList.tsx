import type { Product } from '../types'
import ProductCard from './ProductCard'

interface ProductListProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
  emptyText: string
}

export default function ProductList({
  products,
  favoriteIds,
  onToggleFavorite,
  emptyText,
}: ProductListProps) {
  if (products.length === 0) {
    return <p className="rounded-lg bg-white p-4 text-center text-slate-600 shadow-sm">{emptyText}</p>
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
