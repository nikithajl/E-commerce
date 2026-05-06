import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Store } from "../Store"
import { Helmet } from "react-helmet-async"
import CheckoutSteps from "../components/CheckoutSteps"
import { Button, Form } from "react-bootstrap"

export default function ShippingAddress() {
    const navigate = useNavigate()
    const { state, dispatch } = useContext(Store)
    const {
        userInfo,
        cart: { shippingAddress },
    } = state

    useEffect(() => {
        if (!userInfo) {
            navigate('/signin?redirect=/shipping')
        }
    }, [userInfo, navigate])

    const [fullName, setFullName] = useState(shippingAddress.fullName || '')
    const [address, setAddress] = useState(shippingAddress.address || '')
    const [city, setCity] = useState(shippingAddress.city || '')
    const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '')
    const [country, setCountry] = useState(shippingAddress.country || '')

    const submitHandler = (e:React.SyntheticEvent) => {
        e.preventDefault()
        dispatch({
            type: 'SAVE_SHIPPING_ADDRESS',
            payload: {
                fullName,
                address,
                city,
                postalCode,
                country,
            },
        })
        localStorage.setItem(
            'shippingAddress',
            JSON.stringify({
                fullName,
                address,
                city,
                postalCode,
                country,
            })
        )
        navigate('/payment')
    }

    return (
        <div>
            <Helmet>
                <title>Shipping Address</title>
            </Helmet>
            <CheckoutSteps step1 step2></CheckoutSteps>
            <div style={{marginTop:'70px'}} className="container small-container">
                <h1 style={{color:'white'}} className="my-3">Shipping Address</h1>
                <Form onSubmit={submitHandler}>
                    <Form.Group className="mb-3" controlId="fullName">
                        <Form.Label style={{color:'white'}}>Full Name</Form.Label>
                        <Form.Control value={fullName} onChange={(e) => setFullName(e.target.value)} required/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="address">
                        <Form.Label style={{color:'white'}}>Address</Form.Label>
                        <Form.Control value={address} onChange={(e) => setAddress(e.target.value)} required/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="city">
                        <Form.Label style={{color:'white'}}>City</Form.Label>
                        <Form.Control value={city} onChange={(e) => setCity(e.target.value)} required/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="postalCode">
                        <Form.Label style={{color:'white'}}>Postal Code</Form.Label>
                        <Form.Control value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="country">
                        <Form.Label style={{color:'white'}}>Country</Form.Label>
                        <Form.Control value={country} onChange={(e) => setCountry(e.target.value)} required/>
                    </Form.Group>
                    <div className="mb-3">
                        <Button style={{backgroundColor:'white',border:'none',color:'black'}} type="submit">Continue</Button>
                    </div>
                </Form>
            </div>
        </div>
    )
}