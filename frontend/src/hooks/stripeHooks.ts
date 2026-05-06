import { useMutation, useQuery } from "@tanstack/react-query"
import apiClient from "../apiClient"

type StripeCheckoutSessionResponse = {
    url: string
}

export type StripeCheckoutSessionDetails = {
    id: string
    status: string | null
    payment_status: string
    email_address: string
    update_time: string
    orderId: string
}

export const useCreateStripeCheckoutSessionMutation = () =>
    useMutation({
        mutationFn: async (orderId: string) =>
            (
                await apiClient.post<StripeCheckoutSessionResponse>(
                    'api/stripe/create-checkout-session',
                    { orderId }
                )
            ).data,
    })

export const useGetStripeCheckoutSessionQuery = (
    sessionId: string,
    enabled = true
) =>
    useQuery({
        queryKey: ['stripe-checkout-session', sessionId],
        enabled: enabled && Boolean(sessionId),
        queryFn: async () =>
            (
                await apiClient.get<StripeCheckoutSessionDetails>(
                    `api/stripe/checkout-session/${sessionId}`
                )
            ).data,
    })
