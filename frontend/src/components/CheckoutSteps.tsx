import { Col, Row } from "react-bootstrap"

export default function CheckoutSteps(props: {
    step1?: boolean
    step2?: boolean
    step3?: boolean
    step4?: boolean
}) {
    return (
        <Row className="checkout-steps">
            <Col style={{color:'white'}} className={props.step1 ? 'active' : ''}>Sign In</Col>
            <Col style={{color:'white'}} className={props.step2 ? 'active' : ''}>Shipping</Col>
            <Col style={{color:'white'}} className={props.step3 ? 'active' : ''}>Payment</Col>
            <Col style={{color:'white'}} className={props.step4 ? 'active' : ''}>Place Order</Col>
        </Row>
    )
}