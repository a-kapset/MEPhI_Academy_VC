import { Link, useParams } from 'react-router-dom'
import type { LoadStatus, Product } from '../types'
import RequestState from '../components/RequestState'

interface ProductPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams()

  // Пока список не загружен, искать товар ещё негде
  if (status !== 'success') {
    return <RequestState status={status} />
  }

  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="rounded-lg bg-white p-6 text-center shadow-sm">
        <h1 className="mb-3 text-2xl font-bold">Товар не найден</h1>
        <Link to="/" className="font-medium text-indigo-600 hover:underline">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <Link to="/" className="text-sm font-medium text-indigo-600 hover:underline">
        ← Вернуться в каталог
      </Link>
      <h1 className="mt-3 mb-2 text-2xl font-bold break-words">{product.title}</h1>
      <p className="text-slate-500">Категория: {product.category}</p>
      <p className="mt-1 text-lg font-medium">Цена: {product.price}</p>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        aria-pressed={isFavorite}
        className={
          isFavorite
            ? 'mt-4 rounded-md border border-amber-500 bg-amber-100 px-4 py-2 text-sm font-medium text-amber-900 hover:bg-amber-200'
            : 'mt-4 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100'
        }
      >
        {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      </button>
    </section>
  )
}
