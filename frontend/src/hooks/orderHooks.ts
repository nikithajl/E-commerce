import { useMutation, useQuery } from "@tanstack/react-query"
import { CartItem, ShippingAddress } from "../types/Cart"
import apiClient from "../apiClient"
import { Order } from "../types/Order"

export type PaymentResultPayload = {
    id?: string
    paymentId?: string
    status?: string
    payment_status?: string
    paymentStatus?: string
    update_time?: string
    updateTime?: string
    email_address?: string
    emailAddress?: string
}

export const useGetOrderDetailsQuery = (id: string) =>
useQuery({
    queryKey: ['orders', id],
    queryFn: async () => (await apiClient.get<Order> (`api/orders/${id}`)).data,
})

export const usePayOrderMutation = () =>
useMutation({
    mutationFn: async (details: {
        orderId: string
        paymentResult: PaymentResultPayload
    }) =>
        (
            await apiClient.put<{ message: string; order: Order }>(
                `api/orders/${details.orderId}/pay`,
                details.paymentResult
            ) 
        ).data,
})

export const useCreateOrderMutation = () => useMutation({
    mutationFn: async (order: {
        orderItems: CartItem[]
        shippingAddress: ShippingAddress
        paymentMethod: string
        itemsPrice: number
        shippingPrice: number
        taxPrice: number
        totalPrice: number
    }) => 
        (
            await apiClient.post<{ message: string; order: Order }>(
                `api/orders`,
                order
            )
        ).data,
})

export const useGetOrderHistoryQuery = (userId: string) => 
useQuery({
    queryKey: ['order-history',userId],
    queryFn: async () =>
    (await apiClient.get<Order[]>(`api/orders/history/${userId}`)).data,
})

export const useGetAdminOrderHistoryQuery = () => 
    useQuery({
        queryKey: ['order-history'],
        queryFn: async () =>
        (await apiClient.get<Order[]>(`api/orders/history`)).data,
    })
    
    
