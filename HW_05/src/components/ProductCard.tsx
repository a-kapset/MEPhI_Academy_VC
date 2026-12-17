import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold break-words">
        <Link to={`/products/${product.id}`} className="hover:text-indigo-600 hover:underline">
          {product.title}
        </Link>
      </h2>
      <p className="text-sm text-slate-500">Категория: {product.category}</p>
      <p className="font-medium">Цена: {product.price}</p>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        aria-pressed={isFavorite}
        className={
          isFavorite
            ? 'mt-auto rounded-md border border-amber-500 bg-amber-100 px-3 py-2 text-sm font-medium text-amber-900 hover:bg-amber-200'
            : 'mt-auto rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100'
        }
      >
        {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      </button>
    </article>
  )
}
