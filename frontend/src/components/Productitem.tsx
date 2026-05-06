import { Button,Card } from 'react-bootstrap'
import { Product } from '../types/Product'
import { Link } from 'react-router-dom'
import { Store } from '../Store'
import Rating from './Rating'
import { useContext } from 'react'
import { CartItem } from '../types/Cart'
import { convertProductToCartItem, formatCurrency } from '../utils'
import { toast } from 'react-toastify'
import {Cloudinary} from "@cloudinary/url-gen";
import {AdvancedImage} from '@cloudinary/react';

function ProductItem({ product }: {product: Product}) {
    const { state, dispatch } = useContext(Store)
    const {
        cart: { cartItems },
    } = state

    const addToCartHandler = async (item: CartItem) => {
        const existItem = cartItems.find((x) => x._id === product!._id)
        const quantity = existItem ? existItem.quantity + 1 : 1
        if (product.countStock < quantity) {
            alert('Sorry.Product is out of stock')
            return
        }
        dispatch({
            type: 'CART_ADD_ITEM',
            payload: {...item, quantity },
        })
        toast.success('Product added to the cart')
    }
    
    
    const cld = new Cloudinary({cloud: {cloudName: 'dp25htvix'}});
    
    return (
        <Card style={{marginBottom:"20px"}}>
            <Link to={`/product/${product.slug}`}>
                <AdvancedImage style={{borderBottom:'2px solid black'}}cldImg={cld.image(product.image)} width={300} height={250}/>
            </Link>
            <Card.Body>
                <Link className="text" to={`/product/${product.slug}`}>
                    <Card.Title>{product.name}</Card.Title>
                </Link>
                <Rating rating={product.rating} numReviews={product.numReviews} />
                <Card.Text>{formatCurrency(product.price)}</Card.Text>
                {product.countStock === 0 ? (
                    <Button variant="light" disabled>
                        Out of stock
                    </Button>
                ) : (
                    <Button id ="color" onClick={() => addToCartHandler(convertProductToCartItem(product))}>Add to cart</Button>
                )}
            </Card.Body>
        </Card>
    )
}

export default ProductItem
