import { useNavigate } from "react-router-dom"
import { useGetAdminOrderHistoryQuery, useGetOrderHistoryQuery } from "../hooks/orderHooks"
import { Helmet } from "react-helmet-async"
import { ApiError } from "../types/ApiError"
import MessageBox from "../components/MessageBox"
import { formatCurrency, getError } from "../utils"
import { Button } from "react-bootstrap"
import LoadingPage from "./LoadingPage"

export default function OrderHistoryPage() {
    const navigate = useNavigate()

    const userInfoString = localStorage.getItem('userInfo')
    const userInfo = JSON.parse(userInfoString!)
    const userId = userInfo._id
    const userAdmin = userInfo.isAdmin
    
    const { data: u_orders, isLoading: u_load, error: u_error } =  useGetOrderHistoryQuery(userId)
    const { data: a_orders, isLoading: a_load, error: a_error } = useGetAdminOrderHistoryQuery()
    
    if (u_load || a_load ) {
        return(
            <LoadingPage />
        )
    }


    return (
        <div>
            <Helmet>
                <title>Order History</title>
            </Helmet>

            <h1 style={{color:'white'}}>Order History</h1>
            { (userAdmin) ? (
                a_error ? (
                <MessageBox variant="danger">{getError(a_error as ApiError)}</MessageBox>
            )   : (
                <table style={{marginTop: '30px'}} className="table">
                    <thead>
                        <tr style={{borderBottom:'2px solid black'}}>
                            <th>ORDER ID</th>
                            <th>DATE</th>
                            <th>TOTAL</th>
                            <th>PAID</th>
                            <th>DELIVERED</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        { a_orders && a_orders.map((a_order) => (
                            <tr key={a_order._id}>
                                <td>{a_order._id}</td>
                                <td>{a_order.createdAt.substring(0, 10)}</td>
                                <td>{formatCurrency(a_order.totalPrice)}</td>
                                <td>{a_order.isPaid ? a_order.paidAt.substring(0, 10) : 'No'}</td>
                                <td>{a_order.isDelivered ? a_order.deliveredAt.substring(0, 10) : 'No'}</td>
                                <td>
                                    <Button id="color" type="button" onClick={() => {navigate(`/order/${a_order._id}`)}}>Details</Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )) : (
                u_error ? (
                    <MessageBox variant="danger">{getError(u_error as ApiError)}</MessageBox>
                )   : (
                    <table style={{marginTop: '30px'}} className="table">
                        <thead>
                            <tr style={{borderBottom:'2px solid black'}}>
                                <th>ORDER ID</th>
                                <th>DATE</th>
                                <th>TOTAL</th>
                                <th>PAID</th>
                                <th>DELIVERED</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            { u_orders && u_orders.map((u_order) => (
                                <tr key={u_order._id}>
                                    <td>{u_order._id}</td>
                                    <td>{u_order.createdAt.substring(0, 10)}</td>
                                    <td>{formatCurrency(u_order.totalPrice)}</td>
                                    <td>{u_order.isPaid ? u_order.paidAt.substring(0, 10) : 'No'}</td>
                                    <td>{u_order.isDelivered ? u_order.deliveredAt.substring(0, 10) : 'No'}</td>
                                    <td>
                                        <Button id="color" type="button" onClick={() => {navigate(`/order/${u_order._id}`)}}>Details</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )
            )}
        </div>
    )
}
