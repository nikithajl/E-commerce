import { ApiError } from './types/ApiError'
import { CartItem } from './types/Cart'
import { Product } from './types/Product'

export const getError = (error: ApiError) =>{
    return error.response && error.response.data.message
    ? error.response.data.message
    : error.message
}

export const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
    }).format(value)

export const convertProductToCartItem = (product: Product): CartItem => {
    const cartItem: CartItem = {
        _id: product._id,
        name: product.name,
        slug: product.slug,
        image: product.image,
        price: product.price,
        countStock: product.countStock,
        quantity: 1
    } 
    return cartItem
}
