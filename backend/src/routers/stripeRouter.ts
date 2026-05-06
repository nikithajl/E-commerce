import express, { Request, Response } from 'express'
import asyncHandler from 'express-async-handler'
import Stripe from 'stripe'
import dotenv from 'dotenv'
import { OrderModel } from '../models/orderModel'
import { isAuth } from '../utils'

dotenv.config()
const stripe = new Stripe(process.env.STRIPE_KEY as string)
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173'

export const stripeRouter = express.Router()

stripeRouter.post(
    '/create-checkout-session',
    isAuth,
    asyncHandler(async(req: Request, res: Response) => {
        const { orderId } = req.body
        const order = await OrderModel.findById(orderId)

        if (!order) {
            res.status(404).json({ message: 'Order Not Found' })
            return
        }

        if (String(order.user) !== req.user._id && !req.user.isAdmin) {
            res.status(403).json({ message: 'Unauthorized to pay for this order' })
            return
        }

        const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] =
            order.orderItems.map((item) => ({
                price_data: {
                    currency: 'inr',
                    product_data: {
                        name: item.name,
                    },
                    unit_amount: Math.round(item.price * 100),
                },
                quantity: Number(item.quantity),
            }))

        const session = await stripe.checkout.sessions.create({
            line_items,
            mode: 'payment',
            metadata: {
                orderId: String(order._id),
            },
            success_url:
                `${FRONTEND_URL}/checkout-success?orderId=${order._id}` +
                `&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${FRONTEND_URL}/order/${order._id}`,
        })

        res.send({ url: session.url })
    })
)

stripeRouter.get(
    '/checkout-session/:id',
    isAuth,
    asyncHandler(async (req: Request, res: Response) => {
        const session = await stripe.checkout.sessions.retrieve(req.params.id)

        res.send({
            id: session.id,
            status: session.status,
            payment_status: session.payment_status,
            email_address: session.customer_details?.email || '',
            update_time: new Date(session.created * 1000).toISOString(),
            orderId: session.metadata?.orderId || '',
        })
    })
)
