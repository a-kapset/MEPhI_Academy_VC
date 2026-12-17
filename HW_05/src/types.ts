export interface Product {
  id: number
  title: string
  category: string
  price: number
}

// Ответ DummyJSON: объект с массивом товаров
export interface ProductsResponse {
  products: Product[]
}

export type LoadStatus = 'loading' | 'error' | 'success'
