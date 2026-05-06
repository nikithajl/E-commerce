import { useContext } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Store } from "../Store"
import { toast } from "react-toastify"
import { CartItem } from "../types/Cart"
import { Helmet } from "react-helmet-async"
import { Button, Card, Col, ListGroup, Row } from "react-bootstrap"
import MessageBox from "../components/MessageBox"
import {Cloudinary} from "@cloudinary/url-gen";
import {AdvancedImage} from '@cloudinary/react';
import { formatCurrency } from "../utils";

export default function CartPage() {
    const navigate = useNavigate()

    const {
        state: {
            cart: { cartItems },
        },
        dispatch,
    } = useContext(Store)

    const updateCartHandler = (item: CartItem, quantity: number) => {
        if (item.countStock < quantity) {
            toast.warn('Sorry. Product is out of stock')
            return
        }
        dispatch({
            type: 'CART_ADD_ITEM',
            payload: {...item, quantity },
        })
    }

    const checkoutHandler = () => {
        navigate('/signin?redirect=/shipping')
    }

    const removeItemHandler = (item: CartItem) => {
        dispatch({ type: 'CART_REMOVE_ITEM' , payload: item })
    }

    const cld = new Cloudinary({cloud: {cloudName: 'dp25htvix'}});

    return(
        <div>
            <Helmet>
                <title>Shopping Cart</title>
            </Helmet>
            <h1 style={{color:"white"}}>Shopping Cart</h1>
            <Row>
                <Col style={{marginTop:'20px'}} md={8}>
                    {cartItems.length === 0 ? (
                        <MessageBox>
                            Cart is empty.
                            <Link to="/">Go Shopping</Link>
                        </MessageBox>
                    ) : (
                        <ListGroup>
                            {cartItems.map((item:CartItem) => (
                                <ListGroup.Item key = {item._id} style={{marginTop:'15px', borderRadius:'5px'}}>
                                    <Row className="align-items-center">
                                        <Col md={7}>
                                            <AdvancedImage cldImg={cld.image(item.image)} width={58} height={50}/>
                                            {'      '}
                                            <Link className="text" to={`/product/${item.slug}`}>{item.name}</Link>
                                        </Col>
                                        <Col md={3}>
                                            <Button id="color" onClick={() => updateCartHandler(item, item.quantity - 1)} disabled={item.quantity === 1}>
                                                <i className="fas fa-minus-circle"></i>
                                            </Button>{'    '}
                                            <span>{item.quantity}</span>{'    '}
                                            <Button id="color" onClick={() => updateCartHandler(item, item.quantity + 1)} disabled={item.quantity === item.countStock}>
                                                <i className="fas fa-plus-circle"></i>
                                            </Button>
                                        </Col>
                                        <Col md={1}>{formatCurrency(item.price)}</Col>
                                        <Col md={1}>
                                            <Button  id="color" onClick={() => removeItemHandler(item)}>
                                                <i className="fas fa-trash"></i>
                                            </Button>
                                        </Col>    
                                    </Row>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    )}
                </Col>
                <Col style={{marginTop:'33px'}} md={4}>
                    <Card>
                        <Card.Body>
                            <ListGroup variant="flush">
                                <ListGroup.Item>
                                    <h3>
                                        Subtotal ({cartItems.reduce((a, c) => a + c.quantity, 0)}{' '}
                                        items) : {' '}
                                        {formatCurrency(
                                            cartItems.reduce(
                                                (a, c) => a + c.price * c.quantity,
                                                0
                                            )
                                        )}
                                    </h3>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <div className="d-grid">
                                        <Button id="color" type="button"  onClick={checkoutHandler} disabled={cartItems.length === 0}>
                                            Proceed to Checkout
                                        </Button>
                                    </div>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>                  
                </Col>
            </Row>
        </div>
    )
}
