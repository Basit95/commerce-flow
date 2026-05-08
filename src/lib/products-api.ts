import type { Product, ProductsResponse } from '../types/product'

const BASE_URL = 'https://fakestoreapi.com'

function mapProduct(product: any): Product {
  const category =
    typeof product.category === 'string'
      ? product.category.toLowerCase().replace(/\s+/g, '-')
      : 'general'

  const ratingValue =
    typeof product.rating === 'object'
      ? product.rating?.rate ?? 0
      : product.rating ?? 0

  const stockValue =
    typeof product.rating === 'object'
      ? product.rating?.count ?? 0
      : product.stock ?? 0

  return {
    id: product.id,
    title: product.title,
    description: product.description,
    category,
    price: Number(product.price) || 0,
    discountPercentage: 0,
    rating: Number(ratingValue) || 0,
    stock: Number(stockValue) || 0,
    brand: 'Fake Store',
    thumbnail: product.image,
    images: [product.image],
  }
}

function buildResponse(products: Product[], limit?: number, skip?: number): ProductsResponse {
  return {
    products,
    total: products.length,
    skip: skip ?? 0,
    limit: limit ?? products.length,
  }
}

export async function getProducts(limit = 8, skip = 0): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}/products`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`)
  }

  const data = await response.json()
  const mapped = data.map(mapProduct)
  const paginated = mapped.slice(skip, skip + limit)

  return buildResponse(paginated, limit, skip)
}

export async function getProductById(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.status}`)
  }

  const data = await response.json()
  return mapProduct(data)
}

export async function searchProducts(query: string): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}/products`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Failed to search products: ${response.status}`)
  }

  const data = await response.json()
  const mapped = data.map(mapProduct)

  const filtered = mapped.filter((product: Product) => {
    const q = query.toLowerCase()
    return (
      product.title.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      (product.brand || '').toLowerCase().includes(q)
    )
  })

  return buildResponse(filtered, filtered.length, 0)
}

export async function getCategories(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/products/categories`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status}`)
  }

  const data = await response.json()
  return data.map((category: string) => category.toLowerCase().replace(/\s+/g, '-'))
}

export async function getProductsByCategory(category: string): Promise<ProductsResponse> {
  const normalizedCategory = category.replace(/-/g, ' ')
  const response = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(normalizedCategory)}`,
    {
      cache: 'no-store',
    }
  )

  if (!response.ok) {
    throw new Error(`Failed to fetch category products: ${response.status}`)
  }

  const data = await response.json()
  const mapped = data.map(mapProduct)

  return buildResponse(mapped, mapped.length, 0)
}