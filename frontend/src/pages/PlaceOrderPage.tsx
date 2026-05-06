import { useContext, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Store } from "../Store"
import { useCreateOrderMutation } from "../hooks/orderHooks"
import { toast } from "react-toastify"
import { formatCurrency, getError } from "../utils"
import { ApiError } from "../types/ApiError"
import CheckoutSteps from "../components/CheckoutSteps"
import { Helmet } from "react-helmet-async"
import { Button, Card, Col, ListGroup, Row } from "react-bootstrap"
import LoadingBox from "../components/LoadingBox"
import {Cloudinary} from "@cloudinary/url-gen";
import {AdvancedImage} from '@cloudinary/react';

export default function PlaceOrderPage() {
    const navigate = useNavigate()

    const { state, dispatch } = useContext(Store)
    const { cart }= state

    const round2 = (num: number) => Math.round(num * 100 + Number.EPSILON) /100

    cart.itemsPrice = round2(
        cart.cartItems.reduce((a, c) => a + c.quantity * c.price, 0)
    )
    cart.shippingPrice = cart.itemsPrice > 100 ? round2(0) : round2(10)
    cart.taxPrice = round2(0.15 * cart.itemsPrice)
    cart.totalPrice = cart.itemsPrice + cart.shippingPrice + cart.taxPrice

    const { mutateAsync: createOrder, isLoading } = useCreateOrderMutation()

    const placeOrderHandler = async () => {
        try {
            const data = await createOrder({
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: cart.itemsPrice,
                shippingPrice: cart.shippingPrice,
                taxPrice: cart.taxPrice,
                totalPrice: cart.totalPrice,
            })
            dispatch({ type: 'CART_CLEAR' })
            localStorage.removeItem('cartItems')
            navigate(`/order/${data.order._id}`)
        } catch(err) {
            toast.error(getError(err as ApiError))
        }
    }

    useEffect(() => {
        if (!cart.paymentMethod) {
            navigate('/payment')
        }
    }, [cart, navigate])

    const cld = new Cloudinary({cloud: {cloudName: 'dp25htvix'}});

    return (
        <div>
            <CheckoutSteps step1 step2 step3 step4></CheckoutSteps>
            <div style={{marginTop:'70px'}}>
                <Helmet>
                    <title>Preview Order</title>
                </Helmet>
                <h1 style={{color:'white'}} className="my-3">Preview Order</h1>
                <Row>
                    <Col md={8}>
                        <Card className="mb-3">
                            <Card.Body>
                                <Card.Title>Shipping</Card.Title>
                                <Card.Text>
                                    <strong>Name:</strong> {cart.shippingAddress.fullName} <br/>
                                    <strong>Address:</strong> {cart.shippingAddress.address},
                                    {cart.shippingAddress.city}, {cart.shippingAddress.postalCode},
                                    {cart.shippingAddress.country}
                                </Card.Text>
                                <Button className="my-2" id="color" href="/shipping">Edit</Button>
                            </Card.Body>
                        </Card>
                        <Card className="mb-3">
                            <Card.Body>
                                <Card.Title>Payment</Card.Title>
                                <Card.Text>
                                    <strong>Method:</strong> {cart.paymentMethod}
                                </Card.Text>
                                <Button className="my-2" id="color" href="/payment">Edit</Button>
                            </Card.Body>
                        </Card>
                        <Card className="mb-3">
                            <Card.Body>
                                <Card.Title>Items</Card.Title>
                                <ListGroup variant="flush">
                                    {cart.cartItems.map((item) => (
                                        <ListGroup.Item key={item._id}>
                                            <Row className="align-items-center">
                                                <Col md={6}>
                                                    <AdvancedImage cldImg={cld.image(item.image)} width={58} height={50}/>{'  '}
                                                    <a className="text" href={`/product/${item.slug}`}>{item.name}</a>
                                                </Col>
                                                <Col md={3}>
                                                    <span>{item.quantity}</span>
                                                </Col>
                                                <Col md={3}>{formatCurrency(item.price)}</Col>
                                            </Row>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card>
                            <Card.Body>
                                <Card.Title>Order Summary</Card.Title>
                                <ListGroup variant="flush">
                                    <ListGroup.Item>
                                        <Row>
                                            <Col>Items</Col>
                                            <Col>{formatCurrency(cart.itemsPrice)}</Col>
                                        </Row>
                                    </ListGroup.Item>
                                    <ListGroup.Item>
                                        <Row>
                                            <Col>Shipping</Col>
                                            <Col>{formatCurrency(cart.shippingPrice)}</Col>
                                        </Row>
                                    </ListGroup.Item>
                                    <ListGroup.Item>
                                        <Row>
                                            <Col>Tax</Col>
                                            <Col>{formatCurrency(cart.taxPrice)}</Col>
                                        </Row>
                                    </ListGroup.Item>
                                    <ListGroup.Item>
                                        <Row>
                                            <Col>Order Total</Col>
                                            <Col>
                                                <strong>{formatCurrency(cart.totalPrice)}</strong>
                                            </Col>
                                        </Row>
                                    </ListGroup.Item>
                                    <ListGroup.Item>
                                        <div className="d-grid">
                                            <Button id="color"
                                                type="button"
                                                onClick={placeOrderHandler}
                                                disabled={cart.cartItems.length === 0 || isLoading}
                                            >Place Order</Button>
                                            {isLoading && <LoadingBox></LoadingBox>}
                                        </div>
                                    </ListGroup.Item>
                                </ListGroup>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </div>
        </div>
    )
}   

