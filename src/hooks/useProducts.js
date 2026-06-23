import { useCallback, useEffect, useState } from 'react'

const PRODUCTS_URL = 'https://fakestoreapi.com/products'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchProducts = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch(PRODUCTS_URL)
      if (!response.ok) throw new Error('We could not load the collection.')
      setProducts(await response.json())
    } catch (requestError) {
      setError(requestError.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  return { products, isLoading, error, retry: fetchProducts }
}
