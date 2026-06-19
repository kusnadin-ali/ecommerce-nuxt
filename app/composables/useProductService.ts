export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

export const useProductService = () => {
  const config = useRuntimeConfig()
  const getAllProducts = () => {
    return useFetch<Product[]>(`${config.public.apiBaseUrl}/products`)
  }

  // Nanti kamu bisa tambah method lain di sini, misalnya:
  // const getProductById = (id: number) => { ... }

  return {
    getAllProducts
  }
}
