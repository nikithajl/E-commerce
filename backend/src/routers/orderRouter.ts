import express, { Request, Response } from 'express'
import asyncHandler from 'express-async-handler'
import { isAuth } from '../utils'
import { OrderModel } from '../models/orderModel'
import { Product } from '../models/productModel'

export const orderRouter = express.Router()

orderRouter.get(
    '/history/:userId',
    asyncHandler(async (req:Request, res:Response) => {
        const orders = await OrderModel.find({ user: req.params.userId })
        res.json(orders)
    })
)

orderRouter.get(
    '/history',
    asyncHandler(async (req:Request, res:Response) => {
        const orders = await OrderModel.find()
        res.json(orders)
    })
)


orderRouter.get(
    '/:id',
    asyncHandler(async (req: Request, res: Response) => {
        const order = await OrderModel.findById(req.params.id)
        if (order) {
            res.json(order)
        } else {
            res.status(404).json({ message: 'Order Not Found' })
        }
    })
)

orderRouter.post(
    '/',
    isAuth,
    asyncHandler(async (req: Request, res: Response)=> {
        if (req.body.orderItems.length === 0) {
            res.status(400).json({message: 'Cart is empty'})
        } else {
            const createdOrder = await OrderModel.create({
                orderItems: req.body.orderItems.map((x: Product) => ({
                    ...x,
                    product: x._id,
                })),
                shippingAddress: req.body.shippingAddress,
                paymentMethod: req.body.paymentMethod,
                itemsPrice: req.body.itemsPrice,
                shippingPrice: req.body.shippingPrice,
                taxPrice: req.body.totalPrice,
                totalPrice: req.body.totalPrice,
                user: req.user._id,
             })
             res.status(201).json({ message: 'Order Created', order: createdOrder })
        }
    })

)

orderRouter.put(
    '/:id/pay',
    isAuth,
    asyncHandler(async (req: Request, res: Response) => {
        const order = await OrderModel.findById(req.params.id)

        if (order) {
            if (String(order.user) !== req.user._id && !req.user.isAdmin) {
                res.status(403).json({ message: 'Unauthorized to update this order' })
                return
            }

            const paymentTimestamp =
                req.body.update_time || req.body.updateTime || new Date().toISOString()

            order.isPaid = true
            order.paidAt = new Date(paymentTimestamp)
            order.paymentResult = {
                paymentId: req.body.id || req.body.paymentId,
                status:
                    req.body.status ||
                    req.body.payment_status ||
                    req.body.paymentStatus,
                update_time: paymentTimestamp,
                email_address:
                    req.body.email_address || req.body.emailAddress || '',
            }
            const updateOrder = await order.save()

            res.send({ order: updateOrder, message: 'Payment Successful' })
        }   else {
            res.status(404).json({ message: 'Order Not Found' })
        } 
    })
)
