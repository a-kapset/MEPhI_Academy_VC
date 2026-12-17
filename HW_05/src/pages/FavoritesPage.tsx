import type { LoadStatus, Product } from '../types'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface FavoritesPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Избранное</h1>
      {status === 'success' ? (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          emptyText="В избранном пока ничего нет"
        />
      ) : (
        <RequestState status={status} />
      )}
    </>
  )
}
