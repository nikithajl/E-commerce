import { Link, useParams } from "react-router-dom"
import { useGetOrderDetailsQuery } from "../hooks/orderHooks"
import LoadingBox from "../components/LoadingBox"
import MessageBox from "../components/MessageBox"
import { ApiError } from "../types/ApiError"
import { formatCurrency, getError } from "../utils"
import { Helmet } from "react-helmet-async"
import { Button, Card, Col, ListGroup, Row } from "react-bootstrap"
import { toast } from "react-toastify"
import { Cloudinary } from "@cloudinary/url-gen"
import { AdvancedImage } from "@cloudinary/react"
import { useCreateStripeCheckoutSessionMutation } from "../hooks/stripeHooks"

export default function OrderPage() {
    const params = useParams()
    const { id: orderId } = params

    const { data: order, isLoading, error } = useGetOrderDetailsQuery(orderId!)
    const {
        mutateAsync: createStripeCheckoutSession,
        isLoading: loadingStripeCheckout,
    } = useCreateStripeCheckoutSessionMutation()

    const startStripeCheckout = async () => {
        try {
            const { url } = await createStripeCheckoutSession(orderId!)
            window.location.href = url
        } catch (err) {
            toast.error(getError(err as ApiError))
        }
    }

    const cld = new Cloudinary({ cloud: { cloudName: 'dp25htvix' } })

    return isLoading ? (
        <LoadingBox></LoadingBox>
    ) : error ? (
        <MessageBox variant="danger">{getError(error as ApiError)}</MessageBox>
    ) : !order ? (
        <MessageBox variant="danger">Order Not Found</MessageBox>
    ) : (
        <div style={{ marginTop: '70px' }}>
            <Helmet>
                <title>Order {orderId}</title>
            </Helmet>
            <h1 style={{ color: 'white' }} className="my-3">
                Order : {orderId}
            </h1>
            <Row>
                <Col md={8}>
                    <Card className="mb-3">
                        <Card.Body>
                            <Card.Title>Shipping</Card.Title>
                            <Card.Text>
                                <strong>Name:</strong> {order.shippingAddress.fullName} <br />
                                <strong>Address:</strong> {order.shippingAddress.address},
                                {order.shippingAddress.city}, {order.shippingAddress.postalCode},
                                {order.shippingAddress.country}
                            </Card.Text>
                            {order.isDelivered ? (
                                <MessageBox variant="success">
                                    Delivered at {order.deliveredAt}
                                </MessageBox>
                            ) : (
                                <MessageBox variant="warning">Not Delivered</MessageBox>
                            )}
                        </Card.Body>
                    </Card>

                    <Card className="mb-3">
                        <Card.Body>
                            <Card.Title>Payment</Card.Title>
                            <Card.Text>
                                <strong>Method:</strong> {order.paymentMethod}
                            </Card.Text>
                            {order.isPaid ? (
                                <MessageBox variant="success">
                                    Paid at {order.paidAt}
                                </MessageBox>
                            ) : (
                                <MessageBox variant="warning">Not Paid</MessageBox>
                            )}
                        </Card.Body>
                    </Card>

                    <Card className="mb-3">
                        <Card.Body>
                            <Card.Title>Items</Card.Title>
                            <ListGroup variant="flush">
                                {order.orderItems.map((item) => (
                                    <ListGroup.Item key={item._id}>
                                        <Row className="align-items-center">
                                            <Col md={9}>
                                                <AdvancedImage
                                                    cldImg={cld.image(item.image)}
                                                    width={58}
                                                    height={50}
                                                />{'   '}
                                                <Link className="text" to={`/product/${item.slug}`}>
                                                    {item.name}
                                                </Link>
                                            </Col>
                                            <Col md={1}>
                                                <span>{item.quantity}</span>
                                            </Col>
                                            <Col md={2}>{formatCurrency(item.price)}</Col>
                                        </Row>
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="mb-3">
                        <Card.Body>
                            <Card.Title>Order Summary</Card.Title>
                            <ListGroup variant="flush">
                                <ListGroup.Item>
                                    <Row>
                                        <Col>Items</Col>
                                        <Col>{formatCurrency(order.itemsPrice)}</Col>
                                    </Row>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <Row>
                                        <Col>Tax</Col>
                                        <Col>{formatCurrency(order.taxPrice)}</Col>
                                    </Row>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <Row>
                                        <Col>
                                            <strong>Order Total</strong>
                                        </Col>
                                        <Col>
                                            <strong>{formatCurrency(order.totalPrice)}</strong>
                                        </Col>
                                    </Row>
                                </ListGroup.Item>
                                {!order.isPaid && (
                                    <ListGroup.Item>
                                        <div className="d-grid">
                                            <Button
                                                id="color"
                                                onClick={() => {
                                                    void startStripeCheckout()
                                                }}
                                                disabled={loadingStripeCheckout}
                                            >
                                                Pay with Stripe
                                            </Button>
                                        </div>
                                        {loadingStripeCheckout && <LoadingBox></LoadingBox>}
                                    </ListGroup.Item>
                                )}
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    )
}
