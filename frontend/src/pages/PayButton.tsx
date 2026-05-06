import { Button } from "react-bootstrap"
import apiClient from "../apiClient"


export default function PayButton () {
    const userInfoString = localStorage.getItem('userInfo');
    const userInfo = JSON.parse(userInfoString || '{}');
    const userId = userInfo._id;

    
    const handleCheckout = async () => {
        await apiClient.post(`api/stripe/create-checkout-session`, userId)
        .then((res) => {
            if (res.data.apiClient) {
                window.location.href = res.data.apiClient
            }
        })
        .catch((err) => console.log(err.message))
    }

    return (
        <Button id="color" onClick = {() => handleCheckout()}>Test Pay</Button>
    )
}