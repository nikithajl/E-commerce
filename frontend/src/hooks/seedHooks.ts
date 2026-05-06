import { useMutation } from "@tanstack/react-query"
import apiClient from "../apiClient"
import { Product } from "../types/Product"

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
            await apiClient.post<{ product: Product}>(`api/seed/delproduct`, product)
        ).data,
    })