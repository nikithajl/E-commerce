import { useMutation, useQuery } from "@tanstack/react-query"
import apiClient from "../apiClient"
import { Product } from "../types/Product"


export const useGetProductsQuery = () =>
    useQuery({
        queryKey: ['products'],
        queryFn: async () => (await apiClient.get<Product[]>(`api/products`)).data,
    })

export const useGetProductDetailsBySlugQuery = (slug: string) =>
    useQuery({
        queryKey: ['products',slug],
        queryFn: async () => (await apiClient.get<Product>(`api/products/slug/${slug}`)).data,
    })    

export const useCreateProductMutation = () =>
    useMutation({
        mutationFn: async (product: {
            _id?: string,
            name: string,
            slug: string,
            category: string,
            image: string,
            brand: string,   
            price: number,
            countStock: number,       
            description: string,
            rating: number,
            numReviews: number,
        }) =>
        (
            await apiClient.post<{ product: Product}>(`api/products`, product)
        ).data,
    })

    

