import { useState } from 'react'
import type { LoadStatus, Product } from '../types'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface CatalogPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [query, setQuery] = useState('')

  const foundProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Каталог</h1>
      <SearchForm onSearch={setQuery} />
      {status === 'success' ? (
        <ProductList
          products={foundProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          emptyText="Ничего не найдено"
        />
      ) : (
        <RequestState status={status} />
      )}
    </>
  )
}
