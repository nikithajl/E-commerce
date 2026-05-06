import { useEffect, useRef } from "react"
import { Helmet } from "react-helmet-async"
import { useNavigate, useSearchParams } from "react-router-dom"
import LoadingBox from "../components/LoadingBox"
import MessageBox from "../components/MessageBox"
import { usePayOrderMutation } from "../hooks/orderHooks"
import { useGetStripeCheckoutSessionQuery } from "../hooks/stripeHooks"
import { toast } from "react-toastify"
import { getError } from "../utils"
import { ApiError } from "../types/ApiError"

export default function CheckoutSuccess() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const sessionId = searchParams.get('session_id') || ''
    const routeOrderId = searchParams.get('orderId') || ''
    const hasUpdatedOrder = useRef(false)

    const {
        data: checkoutSession,
        isLoading,
        error,
    } = useGetStripeCheckoutSessionQuery(sessionId, Boolean(sessionId))
    const { mutateAsync: payOrder, isLoading: loadingPay } = usePayOrderMutation()

    useEffect(() => {
        const finalizeStripePayment = async () => {
            if (!checkoutSession || hasUpdatedOrder.current) {
                return
            }

            if (checkoutSession.payment_status !== 'paid') {
                return
            }

            const orderId = routeOrderId || checkoutSession.orderId

            if (!orderId) {
                return
            }

            hasUpdatedOrder.current = true

            try {
                await payOrder({
                    orderId,
                    paymentResult: {
                        id: checkoutSession.id,
                        status:
                            checkoutSession.status || checkoutSession.payment_status,
                        payment_status: checkoutSession.payment_status,
                        update_time: checkoutSession.update_time,
                        email_address: checkoutSession.email_address,
                    },
                })
                toast.success('Stripe payment successful')
                navigate(`/order/${orderId}`, { replace: true })
            } catch (err) {
                hasUpdatedOrder.current = false
                toast.error(getError(err as ApiError))
            }
        }

        void finalizeStripePayment()
    }, [checkoutSession, navigate, payOrder, routeOrderId])

    if (!sessionId) {
        return (
            <div>
                <Helmet>
                    <title>Checkout Success</title>
                </Helmet>
                <MessageBox variant="danger">Invalid Stripe checkout session.</MessageBox>
            </div>
        )
    }

    if (isLoading || loadingPay) {
        return <LoadingBox></LoadingBox>
    }

    if (error) {
        return (
            <MessageBox variant="danger">
                {getError(error as ApiError)}
            </MessageBox>
        )
    }

    if (!checkoutSession) {
        return (
            <MessageBox variant="danger">
                Unable to load Stripe checkout details.
            </MessageBox>
        )
    }

    if (checkoutSession.payment_status !== 'paid') {
        return (
            <MessageBox variant="warning">
                Stripe payment was not completed.
            </MessageBox>
        )
    }

    return <LoadingBox></LoadingBox>
}
